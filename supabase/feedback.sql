begin;
create schema if not exists arcade_private;
revoke all on schema arcade_private from public,anon,authenticated;
create table arcade_private.games (slug text primary key, title text not null);
insert into arcade_private.games values
('yokai-movers','妖怪搬屋公司'),('scrap-kingdom','垃圾王國：磁鐵大亂鬥'),('cloud-post','雲上郵差'),('monster-wash','怪獸洗衣房'),('bubble-squad','泡泡特攻隊'),('rainy-night-cafe','港式茶記'),('lantern-bastion','風雪燈城');
create table arcade_private.owners (uid uuid primary key references auth.users(id) on delete cascade);
create table arcade_private.votes (
 game text not null references arcade_private.games(slug), uid uuid not null references auth.users(id) on delete cascade,
 browser uuid not null, vote smallint not null check (vote in (-1,1)), created_at timestamptz not null default now(),
 primary key (game,browser)
);
create table arcade_private.comments (
 id bigint generated always as identity primary key, game text not null references arcade_private.games(slug),
 uid uuid not null references auth.users(id) on delete cascade, nickname text not null check(char_length(nickname) between 1 and 24),
 body text not null check(char_length(body) between 1 and 500),
 status text not null check(status in ('published','pending','hidden')), reason text,
 created_at timestamptz not null default now()
);
create index comments_game_public on arcade_private.comments(game,created_at desc) where status='published';
create index comments_uid_time on arcade_private.comments(uid,created_at desc);
create table arcade_private.moderation (
 id bigint generated always as identity primary key, comment_id bigint not null references arcade_private.comments,
 actor uuid not null, old_status text not null, new_status text not null, created_at timestamptz not null default now()
);
alter table arcade_private.games enable row level security;
alter table arcade_private.owners enable row level security;
alter table arcade_private.votes enable row level security;
alter table arcade_private.comments enable row level security;
alter table arcade_private.moderation enable row level security;
revoke all on all tables in schema arcade_private from public,anon,authenticated;

create function arcade_private.require_owner() returns void language plpgsql stable security definer set search_path='' as $$
begin
 if auth.uid() is null or coalesce(auth.jwt()->>'aal','') <> 'aal2'
   or not exists(select 1 from arcade_private.owners where uid=auth.uid()) then
   raise exception 'Owner MFA required' using errcode='42501';
 end if;
end;
$$;
revoke all on function arcade_private.require_owner() from public,anon,authenticated;

create function public.arcade_is_owner() returns boolean language sql stable security definer set search_path='' as $$
 select auth.uid() is not null and exists(select 1 from arcade_private.owners where uid=auth.uid())
$$;
revoke all on function public.arcade_is_owner() from public,anon,authenticated;
grant execute on function public.arcade_is_owner() to authenticated;

create function public.arcade_feedback(p_game text) returns jsonb language sql stable security definer set search_path='' as $$
 select jsonb_build_object(
  'title',g.title,
  'likes',(select count(*) from arcade_private.votes v where v.game=g.slug and v.vote=1),
  'dislikes',(select count(*) from arcade_private.votes v where v.game=g.slug and v.vote=-1),
  'comments',coalesce((select jsonb_agg(to_jsonb(c) order by c.created_at desc,c.id desc) from
   (select id,nickname,body,created_at from arcade_private.comments where game=g.slug and status='published' order by created_at desc,id desc limit 50) c),'[]'::jsonb))
 from arcade_private.games g where g.slug=p_game
$$;

create function public.arcade_vote(p_game text,p_vote smallint,p_browser uuid) returns void language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null then raise exception 'Login required' using errcode='42501'; end if;
 if p_browser is null or p_vote is null or p_vote not in (-1,0,1) then raise exception 'Invalid vote'; end if;
 if p_vote=0 then delete from arcade_private.votes where game=p_game and browser=p_browser;
 else insert into arcade_private.votes(game,uid,browser,vote) values (p_game,auth.uid(),p_browser,p_vote)
 on conflict(game,browser) do update set vote=excluded.vote,uid=excluded.uid; end if;
end;
$$;

create function public.arcade_comment(p_game text,p_nickname text,p_body text) returns text language plpgsql security definer set search_path='' as $$
declare n text:=btrim(p_nickname); b text:=btrim(p_body); flag text; result text;
begin
 if auth.uid() is null then raise exception 'Login required' using errcode='42501'; end if;
 if n is null or b is null or char_length(n) not between 1 and 24 or char_length(b) not between 1 and 500
  or n ~ '[[:cntrl:]]' or b !~ '[^[:space:]]' then raise exception 'Invalid comment'; end if;
 perform pg_advisory_xact_lock(hashtextextended(auth.uid()::text,8104));
 if (select count(*) from arcade_private.comments where uid=auth.uid() and created_at>now()-interval '1 day')>=8
  or exists(select 1 from arcade_private.comments where uid=auth.uid() and created_at>now()-interval '30 seconds') then return 'rate_limited'; end if;
 if exists(select 1 from arcade_private.comments where uid=auth.uid() and game=p_game and lower(body)=lower(b) and created_at>now()-interval '1 day')
  or (select count(*) from regexp_matches(n||' '||b,'https?://|www[.]','gi'))>=3 then return 'blocked'; end if;
 if (n||' '||b) ~* 'https?://|www[.]|[[:alnum:]_.+-]+@[[:alnum:].-]+[.][[:alpha:]]{2,}' then flag:='連結或聯絡資料';
 elsif b ~ E'(.)\\\\1{8,}' then flag:='重複字元'; end if;
 result:=case when flag is null then 'published' else 'pending' end;
 insert into arcade_private.comments(game,uid,nickname,body,status,reason) values(p_game,auth.uid(),n,b,result,flag);
 return result;
end;
$$;

create function public.arcade_admin(p_status text default 'pending',p_before bigint default null) returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
 perform arcade_private.require_owner();
 if p_status is null or p_status not in ('pending','published','hidden') then raise exception 'Invalid status'; end if;
 return jsonb_build_object(
 'stats',coalesce((select jsonb_agg(to_jsonb(x) order by x.game) from
  (select g.slug as game,g.title,
   (select count(*) from arcade_private.votes v where v.game=g.slug and v.vote=1) as likes,
   (select count(*) from arcade_private.votes v where v.game=g.slug and v.vote=-1) as dislikes,
   (select count(*) from arcade_private.comments c where c.game=g.slug and c.status='pending') as pending,
   (select count(*) from arcade_private.comments c where c.game=g.slug and c.status='published') as published
   from arcade_private.games g) x),'[]'::jsonb),
 'daily',coalesce((select jsonb_agg(to_jsonb(x) order by x.day) from
  (select (d at time zone 'Asia/Hong_Kong')::date as day,
    (select count(*) from arcade_private.votes where created_at>=d and created_at<d+interval '1 day') as votes,
    (select count(*) from arcade_private.comments where created_at>=d and created_at<d+interval '1 day') as comments
    from generate_series((date_trunc('day',now() at time zone 'Asia/Hong_Kong') at time zone 'Asia/Hong_Kong')-interval '6 days',
    date_trunc('day',now() at time zone 'Asia/Hong_Kong') at time zone 'Asia/Hong_Kong',interval '1 day') d) x),'[]'::jsonb),
 'comments',coalesce((select jsonb_agg(to_jsonb(c) order by c.id desc) from
  (select id,game,nickname,body,reason,status,created_at from arcade_private.comments
    where status=p_status and (p_before is null or id<p_before) order by id desc limit 50) c),'[]'::jsonb));
end;
$$;

create function public.arcade_moderate(p_id bigint,p_status text) returns void language plpgsql security definer set search_path='' as $$
declare prior text;
begin
 perform arcade_private.require_owner();
 if p_status is null or p_status not in ('published','hidden') then raise exception 'Invalid status'; end if;
 select status into strict prior from arcade_private.comments where id=p_id for update;
 if prior<>p_status then
  update arcade_private.comments set status=p_status where id=p_id;
  insert into arcade_private.moderation(comment_id,actor,old_status,new_status) values(p_id,auth.uid(),prior,p_status);
 end if;
end;
$$;

revoke all on function public.arcade_feedback(text),public.arcade_vote(text,smallint,uuid),public.arcade_comment(text,text,text),public.arcade_admin(text,bigint),public.arcade_moderate(bigint,text) from public,anon,authenticated;
grant execute on function public.arcade_feedback(text) to anon,authenticated;
grant execute on function public.arcade_vote(text,smallint,uuid),public.arcade_comment(text,text,text),public.arcade_admin(text,bigint),public.arcade_moderate(bigint,text) to authenticated;
commit;

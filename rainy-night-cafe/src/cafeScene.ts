import { DishHandoff } from './dishHandoff';
import { frameCafe } from './view';
import { streetscape, tableSetting } from './streetscape';
import { foodParts } from './foodArt';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import {
  CAMERA_CONFIG,
  COUNTER_BLUEPRINTS,
  ENTRANCE_POS,
  GROUP_TABLE_BLUEPRINT,
  LAMP_SPOTS,
  ROOM,
  STATION_BLUEPRINTS,
  STATION_IDS,
} from './layout';
import { drawMenuSignCanvas, drawNeonSignCanvas } from './i18n';
import { GameSimulation } from './simulation';
import { CafeRenderer, HeldItem, KitchenStationId, RecipeId, RendererMode } from './types';

interface CustomerVisual {
  group: THREE.Group;
  armL?: THREE.Object3D;
  armR?: THREE.Object3D;
  legL?: THREE.Object3D;
  legR?: THREE.Object3D;
  head?: THREE.Object3D;
  mouth?: THREE.Object3D;
  servedDish?: THREE.Group;
}

export class CafeScene implements CafeRenderer {
  public readonly mode: RendererMode = 'webgl';
  public renderer: THREE.WebGLRenderer;
  public scene: THREE.Scene;
  public camera: THREE.PerspectiveCamera;
  private composer: EffectComposer | null = null;
  private bloomPass: UnrealBloomPass | null = null;

  private sim: GameSimulation;
  private canvas: HTMLCanvasElement;

  private templates: Record<string, THREE.Group> = {};
  private playerGroup = new THREE.Group();
  private playerModel?: THREE.Group;
  private playerArmL?: THREE.Object3D;
  private playerArmR?: THREE.Object3D;
  private playerLegL?: THREE.Object3D;
  private playerLegR?: THREE.Object3D;
  private playerTray?: THREE.Object3D;

  private currentHeldKey = '';
  private currentHeldMesh?: THREE.Group;

  private tableGroups: Map<number, THREE.Group> = new Map();
  private tableDirtyVisuals: Map<number, THREE.Group> = new Map();
  private groupDishVisuals: [THREE.Group | null, THREE.Group | null] = [null, null];
  private groupDishKeys: [string, string] = ['', ''];
  private customerVisuals: Map<string, CustomerVisual> = new Map();
  private stationReadyMeshes: Partial<Record<KitchenStationId, { key: string; mesh: THREE.Group }>> = {};

  private highlightRing: THREE.Mesh;
  private rainLines!: THREE.LineSegments;
  private rainPositions!: Float32Array;
  private windowCanvas!: HTMLCanvasElement;
  private windowCtx!: CanvasRenderingContext2D;
  private windowTex!: THREE.CanvasTexture;
  private raindrops: Array<{ x: number; y: number; len: number; speed: number }> = [];
  private neonLights: THREE.PointLight[] = [];
  private clockMinuteHand?: THREE.Object3D;
  private menuSignCanvas!: HTMLCanvasElement;
  private menuSignTex!: THREE.CanvasTexture;
  private neonSignCanvas!: HTMLCanvasElement;
  private neonSignTex!: THREE.CanvasTexture;

  private readonly handoff = new DishHandoff();
  private readonly trayPoint = new THREE.Vector3();
  private elapsed = 0;
  private lastWindowDraw = -1;
  private low = false;
  private updateStreet!: (time:number)=>void;
  private stationModels = new Map<KitchenStationId,THREE.Group>();
  private items = new Map<string,THREE.Group>();
  private cameraYaw = 0;
  private cameraZoom = 1;

  constructor(canvas: HTMLCanvasElement, sim: GameSimulation) {
    this.canvas = canvas;
    this.sim = sim;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    } catch {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
    }
    const gl = renderer.getContext();
    if (!gl) {
      renderer.dispose();
      throw new Error('WebGL context unavailable');
    }
    this.renderer = renderer;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b161c);
    this.scene.fog = new THREE.FogExp2(0x0b161c, 0.011);

    this.camera = new THREE.PerspectiveCamera(CAMERA_CONFIG.fov, 16 / 9, CAMERA_CONFIG.near, CAMERA_CONFIG.far);
    this.camera.position.set(CAMERA_CONFIG.pos.x, CAMERA_CONFIG.pos.y, CAMERA_CONFIG.pos.z);
    this.camera.lookAt(CAMERA_CONFIG.lookAt.x, CAMERA_CONFIG.lookAt.y, CAMERA_CONFIG.lookAt.z);

    try {
      const composer = new EffectComposer(this.renderer);
      composer.addPass(new RenderPass(this.scene, this.camera));
      const bloomPass = new UnrealBloomPass(new THREE.Vector2(800, 600), 0.18, 0.38, 0.92);
      composer.addPass(bloomPass);
      composer.addPass(new OutputPass());
      this.composer = composer;
      this.bloomPass = bloomPass;
    } catch {
      this.composer = null;
      this.bloomPass = null;
    }

    const ringGeo = new THREE.RingGeometry(0.76, 0.94, 36);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffd25a,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
    });
    this.highlightRing = new THREE.Mesh(ringGeo, ringMat);
    this.highlightRing.position.y = 0.04;
    this.highlightRing.visible = false;
    this.scene.add(this.highlightRing);

    this.scene.add(this.playerGroup);

    this.setupLighting();
    this.buildCafeArchitecture();
    this.buildServiceFurniture();
    this.buildExtraKitchenStations();
    this.buildRainAndNeonExterior();
    this.updateStreet = streetscape(this.scene,this.sim);
    this.installCameraControls();
    this.resize();
  }

  private createTakeawayBagMesh(): THREE.Group {
    const g = new THREE.Group();
    const kraftMat = new THREE.MeshStandardMaterial({ color: 0xc9965b, roughness: 0.8 });
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0xc6322b, roughness: 0.5 });
    const handleMat = new THREE.MeshStandardMaterial({ color: 0x5c361c, roughness: 0.7 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.16), kraftMat);
    body.position.y = 0.14;
    body.castShadow = true;
    g.add(body);

    const band = new THREE.Mesh(new THREE.BoxGeometry(0.246, 0.06, 0.166), stripeMat);
    band.position.y = 0.15;
    g.add(band);

    const fold = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, 0.12), kraftMat);
    fold.position.y = 0.29;
    g.add(fold);

    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 12, Math.PI), handleMat);
    handle.position.y = 0.30;
    g.add(handle);
    return g;
  }

  private createItemMesh(itemKey: string): THREE.Group {
    // Immutable geometries and materials are shared across servings and stations.
    let model=this.items.get(itemKey);
    if(!model){
      model=this.makeDish(itemKey);
      model.scale.multiplyScalar(1.24);
      this.items.set(itemKey,model);
    }
    return model.clone();
  }

  private makeDish(itemKey: string): THREE.Group {
    if (itemKey === 'bag') return this.createTakeawayBagMesh();
    if ((itemKey === 'pineapple_butter' || itemKey === 'pineapple_bun') && this.templates.dish_bun) {
      const m = this.templates.dish_bun.clone();
      m.scale.setScalar(itemKey === 'pineapple_bun' ? 0.96 : 1.1);
      return m;
    }
    if (itemKey === 'hot_milk_tea' && this.templates.dish_tea) {
      const m = this.templates.dish_tea.clone();
      m.scale.setScalar(1.15);
      return m;
    }

    const g = new THREE.Group();
    const plateMat = new THREE.MeshStandardMaterial({ color: 0xf4efe3, roughness: 0.35 });
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.025, 14), plateMat);
    plate.position.y = 0.015;
    g.add(plate);
    const extra = foodParts(itemKey);
    if (extra) {
      for (const [shape,color,x,y,z,w,h,d] of extra) {
        const geo = shape === 'box' ? new THREE.BoxGeometry(w,h,d) :
          shape === 'dot' ? new THREE.SphereGeometry(.5,10,8) :
            new THREE.CylinderGeometry(w/2,w*.44,h,14);
        const mat = new THREE.MeshStandardMaterial({color, roughness: shape==='disk' ? .43 : .63});
        const part = new THREE.Mesh(geo, mat);
        if (shape==='dot') part.scale.set(w,h,d);
        part.position.set(x,y,z);
        g.add(part);
      }
      return g;
    }

    if (itemKey === 'iced_milk_tea' || itemKey === 'cold_milk_tea_base' || itemKey === 'iced_lemon_tea' || itemKey === 'lemon_tea_base') {
      const isLemon = itemKey.includes('lemon');
      const hasIce = itemKey === 'iced_milk_tea' || itemKey === 'iced_lemon_tea';
      const liquidMat = new THREE.MeshStandardMaterial({
        color: isLemon ? 0xb84b18 : 0xd48c46,
        roughness: 0.25,
      });
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.075, 0.24, 12), liquidMat);
      glass.position.y = 0.14;
      g.add(glass);
      if (isLemon) {
        const lemon = new THREE.Mesh(
          new THREE.CylinderGeometry(0.065, 0.065, 0.02, 10),
          new THREE.MeshStandardMaterial({ color: 0xffe44d, roughness: 0.4 })
        );
        lemon.position.set(0.02, 0.22, 0);
        lemon.rotation.z = 0.5;
        g.add(lemon);
      }
      if (hasIce) {
        const iceMat = new THREE.MeshStandardMaterial({ color: 0xd6f4ff, roughness: 0.15 });
        const ice1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.05), iceMat);
        ice1.position.set(-0.02, 0.25, 0.02);
        g.add(ice1);
        const straw = new THREE.Mesh(
          new THREE.CylinderGeometry(0.01, 0.01, 0.16, 6),
          new THREE.MeshStandardMaterial({ color: isLemon ? 0x3da87e : 0x2d8cd6 })
        );
        straw.position.set(0.03, 0.30, 0);
        straw.rotation.z = -0.22;
        g.add(straw);
      }
      return g;
    }

    if (itemKey === 'yuenyeung' || itemKey === 'tea_with_coffee' || itemKey === 'brewed_tea') {
      const cupMat = new THREE.MeshStandardMaterial({ color: 0xf7f2e8, roughness: 0.3 });
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.08, 0.15, 12), cupMat);
      cup.position.y = 0.09;
      g.add(cup);
      const col = itemKey === 'brewed_tea' ? 0x8f4318 : 0x5c341d;
      const top = new THREE.Mesh(
        new THREE.CylinderGeometry(0.092, 0.092, 0.02, 12),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.3 })
      );
      top.position.y = 0.165;
      g.add(top);
      return g;
    }

    if (itemKey === 'luncheon_noodles' || itemKey === 'noodle_bowl' || itemKey === 'boiled_noodles') {
      const bowl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.17, 0.11, 0.12, 14),
        new THREE.MeshStandardMaterial({ color: itemKey === 'luncheon_noodles' ? 0xd9382e : 0xf4efe3, roughness: 0.4 })
      );
      bowl.position.y = 0.07;
      g.add(bowl);
      const noodles = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.14, 0.03, 12),
        new THREE.MeshStandardMaterial({ color: 0xf5c84c, roughness: 0.7 })
      );
      noodles.position.y = 0.13;
      g.add(noodles);
      if (itemKey === 'luncheon_noodles') {
        const meat = new THREE.Mesh(
          new THREE.BoxGeometry(0.10, 0.025, 0.08),
          new THREE.MeshStandardMaterial({ color: 0xe86b6b, roughness: 0.5 })
        );
        meat.position.set(-0.04, 0.155, 0);
        g.add(meat);
        const eggW = new THREE.Mesh(
          new THREE.CylinderGeometry(0.055, 0.055, 0.015, 10),
          new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 })
        );
        eggW.position.set(0.05, 0.155, 0.02);
        g.add(eggW);
        const yolk = new THREE.Mesh(
          new THREE.SphereGeometry(0.024, 8, 6),
          new THREE.MeshStandardMaterial({ color: 0xffb703, roughness: 0.3 })
        );
        yolk.position.set(0.05, 0.168, 0.02);
        g.add(yolk);
      }
      return g;
    }

    if (itemKey === 'french_toast' || itemKey === 'fried_toast' || itemKey === 'egg_bread' || itemKey === 'toasted_bread') {
      const col = itemKey === 'egg_bread' ? 0xffe46b : itemKey === 'toasted_bread' ? 0xd4964a : 0xd98422;
      const toast = new THREE.Mesh(
        new THREE.BoxGeometry(0.20, 0.07, 0.18),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.65 })
      );
      toast.position.y = 0.065;
      g.add(toast);
      if (itemKey === 'french_toast') {
        const butter = new THREE.Mesh(
          new THREE.BoxGeometry(0.07, 0.025, 0.07),
          new THREE.MeshStandardMaterial({ color: 0xffe44d, roughness: 0.35 })
        );
        butter.position.y = 0.11;
        g.add(butter);
      }
      return g;
    }

    if (itemKey === 'club_sandwich' || itemKey === 'assembled_sandwich') {
      const bread = new THREE.MeshStandardMaterial({ color: 0xebc078, roughness: 0.7 });
      const lettuce = new THREE.MeshStandardMaterial({ color: 0x4caf50, roughness: 0.7 });
      const ham = new THREE.MeshStandardMaterial({ color: 0xff7d7d, roughness: 0.6 });
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.03, 0.16), bread);
      b1.position.y = 0.045;
      g.add(b1);
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.02, 0.15), lettuce);
      l.position.y = 0.07;
      g.add(l);
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.15), ham);
      h.position.y = 0.09;
      g.add(h);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.03, 0.16), bread);
      b2.position.y = 0.115;
      g.add(b2);
      return g;
    }

    // Curry fishballs / default
    const ballMat = new THREE.MeshStandardMaterial({ color: 0xf2a900, roughness: 0.4 });
    for (const bx of [-0.06, 0, 0.06]) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), ballMat);
      b.position.set(bx, 0.065, 0);
      g.add(b);
    }
    if (itemKey === 'curry_fishballs') {
      const skewer = new THREE.Mesh(
        new THREE.CylinderGeometry(0.008, 0.008, 0.28, 6),
        new THREE.MeshStandardMaterial({ color: 0x8a5a2b })
      );
      skewer.rotation.z = Math.PI / 2;
      skewer.position.y = 0.065;
      g.add(skewer);
    }
    return g;
  }

  private createDirtyDishesMesh(): THREE.Group {
    const g = new THREE.Group();
    const plateMat = new THREE.MeshStandardMaterial({ color: 0xe3dcc8, roughness: 0.55 });
    const stainMat = new THREE.MeshStandardMaterial({ color: 0x7d4c2a, roughness: 0.7 });
    const cupMat = new THREE.MeshStandardMaterial({ color: 0xd9d2c0, roughness: 0.5 });

    const plate1 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.03, 12), plateMat);
    plate1.position.set(0.05, 0.76, -0.05);
    g.add(plate1);

    const plate2 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.03, 12), plateMat);
    plate2.position.set(0.08, 0.795, -0.03);
    plate2.rotation.z = 0.08;
    g.add(plate2);

    const stain = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.01, 10), stainMat);
    stain.position.set(0.08, 0.815, -0.03);
    g.add(stain);

    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.11, 10), cupMat);
    cup.position.set(-0.18, 0.79, 0.10);
    cup.rotation.z = 1.1;
    g.add(cup);

    return g;
  }

  public async loadAssets(): Promise<void> {
    const texLoader = new THREE.TextureLoader();
    const gltfLoader = new GLTFLoader();

    const safeTex = async (url: string, isColor: boolean, rx: number, ry: number): Promise<THREE.Texture | null> => {
      try {
        const tex = await texLoader.loadAsync(url);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(rx, ry);
        if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      } catch (err) {
        console.warn('Texture load fallback:', url, err);
        return null;
      }
    };

    const safeGltf = async (url: string): Promise<THREE.Group | null> => {
      try {
        const gltf = await gltfLoader.loadAsync(url);
        return gltf.scene;
      } catch (err) {
        console.warn('GLB load fallback:', url, err);
        return null;
      }
    };

    const [
      floorColor,
      floorNormal,
      floorRough,
      tileColor,
      tileNormal,
      tileRough,
      playerModel,
      customerModel,
      boothModel,
      bunStationModel,
      teaStationModel,
      discardModel,
      dishBunModel,
      dishTeaModel,
      lampModel,
    ] = await Promise.all([
      safeTex('assets/textures/cafe_floor.webp', true, 10, 8),
      safeTex('assets/textures/cafe_floor_normal.webp', false, 10, 8),
      safeTex('assets/textures/cafe_floor_roughness.webp', false, 10, 8),
      safeTex('assets/textures/mint_tiles.webp', true, 10, 2),
      safeTex('assets/textures/mint_tiles_normal.webp', false, 10, 2),
      safeTex('assets/textures/mint_tiles_roughness.webp', false, 10, 2),
      safeGltf('assets/models/player.glb'),
      safeGltf('assets/models/customer.glb'),
      safeGltf('assets/models/booth_table.glb'),
      safeGltf('assets/models/bun_station.glb'),
      safeGltf('assets/models/tea_station.glb'),
      safeGltf('assets/models/discard_bin.glb'),
      safeGltf('assets/models/dish_bun.glb'),
      safeGltf('assets/models/dish_tea.glb'),
      safeGltf('assets/models/pendant_lamp.glb'),
    ]);

    if (floorColor) {
      const floorMesh = this.scene.getObjectByName('CafeFloor') as THREE.Mesh | undefined;
      if (floorMesh) {
        floorMesh.material = new THREE.MeshStandardMaterial({
          map: floorColor,
          normalMap: floorNormal ?? undefined,
          roughnessMap: floorRough ?? undefined,
          roughness: 0.72,
          metalness: 0.05,
        });
      }
    }

    if (tileColor) {
      for (const wallName of ['BackTileWall', 'RightBacksplash']) {
        const w = this.scene.getObjectByName(wallName) as THREE.Mesh | undefined;
        if (w) {
          w.material = new THREE.MeshStandardMaterial({
            map: tileColor,
            normalMap: tileNormal ?? undefined,
            roughnessMap: tileRough ?? undefined,
            roughness: 0.42,
            metalness: 0.08,
          });
        }
      }
    }

    const prepShadows = (root: THREE.Group | null) => {
      if (!root) return;
      root.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          obj.castShadow = true;
          obj.receiveShadow = true;
        }
      });
    };

    prepShadows(playerModel);
    prepShadows(customerModel);
    prepShadows(boothModel);
    prepShadows(bunStationModel);
    prepShadows(teaStationModel);
    prepShadows(discardModel);
    prepShadows(dishBunModel);
    prepShadows(dishTeaModel);
    prepShadows(lampModel);

    if (customerModel) this.templates.customer = customerModel;
    if (dishBunModel) this.templates.dish_bun = dishBunModel;
    if (dishTeaModel) this.templates.dish_tea = dishTeaModel;

    if (playerModel) {
      this.playerModel = playerModel;
      this.playerGroup.add(this.playerModel);
      this.dressCharacter(this.playerModel,-1);
      this.playerArmL = this.playerModel.getObjectByName('ArmL');
      this.playerArmR = this.playerModel.getObjectByName('ArmR');
      this.playerLegL = this.playerModel.getObjectByName('LegL');
      this.playerLegR = this.playerModel.getObjectByName('LegR');
      this.playerTray = this.playerModel.getObjectByName('TrayPivot');
    }

    if (boothModel) {
      for (const table of this.sim.tables) {
        const tg = boothModel.clone();
        tg.position.set(table.pos.x, 0, table.pos.z);
        tg.visible = table.unlocked;
        tableSetting(tg);
        this.scene.add(tg);
        this.tableGroups.set(table.id, tg);

        const dirty = this.createDirtyDishesMesh();
        dirty.position.set(table.pos.x, 0, table.pos.z);
        dirty.visible = false;
        this.scene.add(dirty);
        this.tableDirtyVisuals.set(table.id, dirty);
      }
    }

    if (bunStationModel) {
      const bp = STATION_BLUEPRINTS.bakery;
      bunStationModel.position.set(bp.pos.x, 0, bp.pos.z);
      bunStationModel.rotation.y = bp.facingYaw;
      bunStationModel.scale.set(0.95, 1.0, 0.95);
      this.stationModels.set('bakery',bunStationModel);
      this.scene.add(bunStationModel);
    }

    if (teaStationModel) {
      const bp = STATION_BLUEPRINTS.kettle;
      teaStationModel.position.set(bp.pos.x, 0, bp.pos.z);
      teaStationModel.rotation.y = bp.facingYaw;
      teaStationModel.scale.set(0.92, 1.0, 0.92);
      this.stationModels.set('kettle',teaStationModel);
      this.scene.add(teaStationModel);
    }

    if (discardModel) {
      discardModel.position.set(this.sim.counters.discard.pos.x, 0, this.sim.counters.discard.pos.z);
      this.scene.add(discardModel);
    }

    if (lampModel) {
      for (const lp of LAMP_SPOTS) {
        const lamp = lampModel.clone();
        lamp.position.set(lp.x, lp.y, lp.z);
        this.scene.add(lamp);
      }
    }
  }

  private setupLighting(): void {
    const hemi = new THREE.HemisphereLight(0xa3d4cc, 0x3b261c, 1.45);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffe0b2, 1.65);
    key.position.set(10.0, 20.0, 12.0);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.near = 3;
    key.shadow.camera.far = 52;
    key.shadow.camera.left = -14;
    key.shadow.camera.right = 14;
    key.shadow.camera.top = 14;
    key.shadow.camera.bottom = -14;
    key.shadow.bias = -0.0005;
    this.scene.add(key);

    for (const lp of LAMP_SPOTS) {
      const pl = new THREE.PointLight(0xffbe6b, lp.intensity, 12.0, 1.6);
      pl.position.set(lp.x, lp.y - 0.65, lp.z);
      this.scene.add(pl);
    }
  }

  private buildCafeArchitecture(): void {
    const floorGeo = new THREE.PlaneGeometry(ROOM.width, ROOM.depth);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({ color: 0xddd1ba, roughness: 0.75 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.name = 'CafeFloor';
    floor.position.set(ROOM.centerX, 0, ROOM.centerZ);
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Kitchen floor runner (right + back-right)
    const kitchenMat = new THREE.MeshStandardMaterial({ color: 0xb9cfc4, roughness: 0.65 });
    const kitchenFloor = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 11.2), kitchenMat);
    kitchenFloor.rotation.x = -Math.PI / 2;
    kitchenFloor.position.set(5.0, 0.008, -1.8);
    kitchenFloor.name = 'KitchenFloor';
    kitchenFloor.receiveShadow = true;
    this.scene.add(kitchenFloor);

    // Takeaway front-right lane
    const takeawayStripMat = new THREE.MeshStandardMaterial({ color: 0xd6b88e, roughness: 0.7 });
    const takeawayStrip = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.9), takeawayStripMat);
    takeawayStrip.rotation.x = -Math.PI / 2;
    takeawayStrip.position.set(3.9, 0.012, 5.75);
    takeawayStrip.receiveShadow = true;
    this.scene.add(takeawayStrip);

    // Distinct Exit Cash Register & Checkout Queue lane (bottom-left near exit)
    const checkoutLaneMat = new THREE.MeshStandardMaterial({ color: 0xa4d9be, roughness: 0.65 });
    const checkoutLane = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.2), checkoutLaneMat);
    checkoutLane.rotation.x = -Math.PI / 2;
    checkoutLane.position.set(-5.2, 0.013, 6.0);
    checkoutLane.receiveShadow = true;
    this.scene.add(checkoutLane);

    // Queue position dots on the checkout lane
    const dotMat = new THREE.MeshStandardMaterial({ color: 0xffd24c, roughness: 0.4 });
    for (const slot of COUNTER_BLUEPRINTS.exit_register.queueSlots) {
      const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.015, 14), dotMat);
      dot.position.set(slot.x, 0.018, slot.z);
      this.scene.add(dot);
    }

    // Open-front floor edge trim
    const sillMat = new THREE.MeshStandardMaterial({ color: 0x20473d, roughness: 0.5 });
    const frontSill = new THREE.Mesh(new THREE.BoxGeometry(ROOM.width + 0.2, 0.16, 0.2), sillMat);
    frontSill.position.set(ROOM.centerX, 0.08, ROOM.maxZ);
    frontSill.receiveShadow = true;
    this.scene.add(frontSill);

    // Entrance/Exit doormat
    const matMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.03, 0.9),
      new THREE.MeshStandardMaterial({ color: 0x8a2822, roughness: 0.9 })
    );
    matMesh.position.set(ENTRANCE_POS.x, 0.015, ENTRANCE_POS.z + 0.45);
    matMesh.receiveShadow = true;
    this.scene.add(matMesh);

    // Back wall
    const wainscotMat = new THREE.MeshStandardMaterial({ color: 0x1e4c41, roughness: 0.55 });
    const backWainscot = new THREE.Mesh(new THREE.BoxGeometry(ROOM.width + 0.2, 1.2, 0.24), wainscotMat);
    backWainscot.position.set(ROOM.centerX, 0.6, ROOM.minZ);
    backWainscot.receiveShadow = true;
    this.scene.add(backWainscot);

    const dadoTrim = new THREE.Mesh(
      new THREE.BoxGeometry(ROOM.width + 0.25, 0.1, 0.28),
      new THREE.MeshStandardMaterial({ color: 0x5c3622, roughness: 0.5 })
    );
    dadoTrim.position.set(ROOM.centerX, 1.22, ROOM.minZ + 0.02);
    this.scene.add(dadoTrim);

    const backTiles = new THREE.Mesh(
      new THREE.BoxGeometry(ROOM.width, 2.7, 0.18),
      new THREE.MeshStandardMaterial({ color: 0x9bd2be, roughness: 0.45 })
    );
    backTiles.name = 'BackTileWall';
    backTiles.position.set(ROOM.centerX, 2.58, ROOM.minZ - 0.02);
    backTiles.receiveShadow = true;
    this.scene.add(backTiles);

    const rightWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 3.0, ROOM.depth),
      new THREE.MeshStandardMaterial({ color: 0x9bd2be, roughness: 0.45 })
    );
    rightWall.name = 'RightBacksplash';
    rightWall.position.set(ROOM.maxX, 1.5, ROOM.centerZ);
    rightWall.receiveShadow = true;
    this.scene.add(rightWall);

    // Retro Cantonese Menu Signboard on back wall
    const signTex = this.createMenuSignTexture();
    const signMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 1.5),
      new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.35 })
    );
    signMesh.position.set(-2.2, 2.7, ROOM.minZ + 0.13);
    this.scene.add(signMesh);

    const signFrame = new THREE.Mesh(
      new THREE.BoxGeometry(5.36, 1.66, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x4d2d1a, roughness: 0.5 })
    );
    signFrame.position.set(-2.2, 2.7, ROOM.minZ + 0.08);
    this.scene.add(signFrame);

    // Vintage wall clock
    const clockGroup = new THREE.Group();
    clockGroup.position.set(3.8, 2.8, ROOM.minZ + 0.12);
    const clockRim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.45, 0.07, 20),
      new THREE.MeshStandardMaterial({ color: 0xc29548, roughness: 0.3, metalness: 0.7 })
    );
    clockRim.rotation.x = Math.PI / 2;
    clockGroup.add(clockRim);
    const clockFace = new THREE.Mesh(
      new THREE.CylinderGeometry(0.39, 0.39, 0.08, 20),
      new THREE.MeshStandardMaterial({ color: 0xfbf4e4, roughness: 0.35 })
    );
    clockFace.rotation.x = Math.PI / 2;
    clockGroup.add(clockFace);
    const handPivot = new THREE.Group();
    handPivot.position.z = 0.05;
    const minHand = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 0.26, 0.02),
      new THREE.MeshStandardMaterial({ color: 0x1d1a18 })
    );
    minHand.position.y = 0.11;
    handPivot.add(minHand);
    clockGroup.add(handPivot);
    this.clockMinuteHand = handPivot;
    this.scene.add(clockGroup);

    // Left Rainy Window Wall
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x173c33, roughness: 0.55 });
    const leftLower = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.0, ROOM.depth + 0.2), frameMat);
    leftLower.position.set(ROOM.minX, 0.5, ROOM.centerZ);
    leftLower.receiveShadow = true;
    this.scene.add(leftLower);

    const leftTop = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.48, ROOM.depth + 0.2), frameMat);
    leftTop.position.set(ROOM.minX, 3.65, ROOM.centerZ);
    this.scene.add(leftTop);

    for (const pz of [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5]) {
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.26, 2.55, 0.18), frameMat);
      mullion.position.set(ROOM.minX, 2.22, pz);
      this.scene.add(mullion);
    }

    this.windowCanvas = document.createElement('canvas');
    this.windowCanvas.width = 512;
    this.windowCanvas.height = 256;
    this.windowCtx = this.windowCanvas.getContext('2d')!;
    this.windowTex = new THREE.CanvasTexture(this.windowCanvas);
    this.windowTex.colorSpace = THREE.SRGBColorSpace;

    for (let i = 0; i < 72; i++) {
      this.raindrops.push({
        x: Math.random() * 512,
        y: Math.random() * 256,
        len: 12 + Math.random() * 28,
        speed: 140 + Math.random() * 140,
      });
    }

    const glassMat = new THREE.MeshPhysicalMaterial({
      map: this.windowTex,
      transparent: true,
      opacity: 0.62,
      roughness: 0.12,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    const windowGlass = new THREE.Mesh(new THREE.PlaneGeometry(ROOM.depth - 0.3, 2.42), glassMat);
    windowGlass.position.set(ROOM.minX + 0.02, 2.22, ROOM.centerZ);
    windowGlass.rotation.y = Math.PI / 2;
    this.scene.add(windowGlass);
  }

  private buildServiceFurniture(): void {
    const redVinyl = new THREE.MeshStandardMaterial({ color: 0xc22124, roughness: 0.48 });
    redVinyl.name='RedVinylMat';
    const creamTrim = new THREE.MeshStandardMaterial({ color: 0xebd9b8, roughness: 0.5 });
    const darkWood = new THREE.MeshStandardMaterial({ color: 0x422619, roughness: 0.6 });
    const marble = new THREE.MeshStandardMaterial({ color: 0xf2ead8, roughness: 0.3 });
    const chrome = new THREE.MeshStandardMaterial({ color: 0xd4dae2, roughness: 0.25, metalness: 0.7 });
    const jadeCabinet = new THREE.MeshStandardMaterial({ color: 0x1e5c4c, roughness: 0.5 });
    const brass = new THREE.MeshStandardMaterial({ color: 0xd4a442, roughness: 0.35, metalness: 0.6 });
    const woodTop = new THREE.MeshStandardMaterial({ color: 0x9e6a3c, roughness: 0.55 });
    const kraftMat = new THREE.MeshStandardMaterial({ color: 0xc9965b, roughness: 0.8 });

    // 1. Group Table (多人枱)
    {
      const g = new THREE.Group();
      g.position.set(GROUP_TABLE_BLUEPRINT.pos.x, 0, GROUP_TABLE_BLUEPRINT.pos.z);

      const top = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.07, 0.78), marble);
      top.position.y = 0.74;
      top.castShadow = true;
      top.receiveShadow = true;
      g.add(top);

      const trim = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.05, 0.84), brass);
      trim.position.y = 0.72;
      g.add(trim);

      for (const lx of [-0.65, 0.65]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.7, 10), chrome);
        leg.position.set(lx, 0.35, 0);
        g.add(leg);
        const base = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.04, 0.45), chrome);
        base.position.set(lx, 0.02, 0);
        g.add(base);
      }

      for (const zSign of [-1, 1]) {
        const bz = zSign * 0.66;
        const base = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.22, 0.48), darkWood);
        base.position.set(0, 0.11, bz);
        base.castShadow = true;
        g.add(base);

        const seat = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.22, 0.5), redVinyl);
        seat.position.set(0, 0.32, bz - zSign * 0.02);
        seat.castShadow = true;
        g.add(seat);

        const back = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.76, 0.14), redVinyl);
        back.position.set(0, 0.62, bz + zSign * 0.18);
        back.castShadow = true;
        g.add(back);

        const cap = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.06, 0.16), creamTrim);
        cap.position.set(0, 1.0, bz + zSign * 0.18);
        g.add(cap);
      }
      this.scene.add(g);
    }

    // 2. NEW Exit Cash Register (出口收銀處) near bottom-left exit
    {
      const reg = COUNTER_BLUEPRINTS.exit_register;
      const g = new THREE.Group();
      g.position.set(reg.pos.x, 0, reg.pos.z);

      const body = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.92, 0.78), darkWood);
      body.position.y = 0.46;
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      const frontPanel = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.56, 0.04), jadeCabinet);
      frontPanel.position.set(0, 0.48, 0.39);
      g.add(frontPanel);

      const brassTrim = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.08, 0.05), brass);
      brassTrim.position.set(0, 0.80, 0.39);
      g.add(brassTrim);

      const top = new THREE.Mesh(new THREE.BoxGeometry(1.50, 0.07, 0.86), marble);
      top.position.y = 0.95;
      top.castShadow = true;
      g.add(top);

      // Vintage brass cash register machine
      const machine = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.34, 0.36), brass);
      machine.position.set(0, 1.15, 0);
      machine.castShadow = true;
      g.add(machine);

      const display = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.14, 0.04),
        new THREE.MeshStandardMaterial({ color: 0x4df5a8, emissive: 0x24b872, emissiveIntensity: 0.75 })
      );
      display.position.set(0, 1.36, 0.04);
      g.add(display);

      this.scene.add(g);
    }

    // 3. Takeaway Cashier Counter (外賣落單)
    {
      const c = COUNTER_BLUEPRINTS.cashier;
      const g = new THREE.Group();
      g.position.set(c.pos.x, 0, c.pos.z);

      const body = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.92, 0.86), jadeCabinet);
      body.position.y = 0.46;
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      const top = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.07, 0.94), marble);
      top.position.y = 0.95;
      top.castShadow = true;
      g.add(top);

      const frontStripe = new THREE.Mesh(new THREE.BoxGeometry(1.80, 0.14, 0.04), brass);
      frontStripe.position.set(0, 0.74, 0.44);
      g.add(frontStripe);

      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.28, 0.08), redVinyl);
      stand.position.set(0.38, 1.12, 0.1);
      g.add(stand);

      this.scene.add(g);
    }

    // 4. Packing Bench (打包枱)
    {
      const p = COUNTER_BLUEPRINTS.packing;
      const g = new THREE.Group();
      g.position.set(p.pos.x, 0, p.pos.z);

      const body = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.88, 1.06), jadeCabinet);
      body.position.y = 0.44;
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      const top = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.07, 1.14), woodTop);
      top.position.y = 0.91;
      top.castShadow = true;
      g.add(top);

      for (let i = 0; i < 3; i++) {
        const bag = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.32), kraftMat);
        bag.position.set(-0.3, 0.96 + i * 0.045, -0.15);
        bag.rotation.y = (i - 1) * 0.08;
        g.add(bag);
      }
      const standingBag = this.createTakeawayBagMesh();
      standingBag.position.set(0.28, 0.94, 0.1);
      g.add(standingBag);

      this.scene.add(g);
    }

    // 5. Takeaway Pickup Counter (外賣取餐)
    {
      const pk = COUNTER_BLUEPRINTS.pickup;
      const g = new THREE.Group();
      g.position.set(pk.pos.x, 0, pk.pos.z);

      const body = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.92, 0.86), redVinyl);
      body.position.y = 0.46;
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      const top = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.07, 0.94), marble);
      top.position.y = 0.95;
      top.castShadow = true;
      g.add(top);

      const frontStripe = new THREE.Mesh(new THREE.BoxGeometry(1.80, 0.14, 0.04), creamTrim);
      frontStripe.position.set(0, 0.74, 0.44);
      g.add(frontStripe);

      const trayMat = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.03, 0.48), brass);
      trayMat.position.set(0, 1.0, 0.04);
      g.add(trayMat);

      this.scene.add(g);
    }
  }

  private buildExtraKitchenStations(): void {
    const cabinet = new THREE.MeshStandardMaterial({ color: 0xc2e3d4, roughness: 0.55 });
    const steel = new THREE.MeshStandardMaterial({ color: 0xcfd7df, roughness: 0.3, metalness: 0.6 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.4, metalness: 0.5 });
    const wood = new THREE.MeshStandardMaterial({ color: 0xc48b52, roughness: 0.6 });
    const curryMat = new THREE.MeshStandardMaterial({ color: 0xe68a00, roughness: 0.35, emissive: 0x4a2200, emissiveIntensity: 0.35 });
    const iceMat = new THREE.MeshStandardMaterial({ color: 0x9be2ff, roughness: 0.15, emissive: 0x267aa8, emissiveIntensity: 0.25 });
    const brass = new THREE.MeshStandardMaterial({ color: 0xd4a442, roughness: 0.35, metalness: 0.6 });
    const porcelain = new THREE.MeshStandardMaterial({ color: 0xf7f2e8, roughness: 0.3 });

    const makeBase = (sid: KitchenStationId, topMat: THREE.Material) => {
      const bp = STATION_BLUEPRINTS[sid];
      const g = new THREE.Group();
      g.position.set(bp.pos.x, 0, bp.pos.z);
      this.stationModels.set(sid,g);
      const w = bp.halfSize.x * 1.92;
      const d = bp.halfSize.z * 1.92;
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, 0.86, d), cabinet);
      body.position.y = 0.43;
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      const top = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, 0.06, d + 0.06), topMat);
      top.position.y = 0.89;
      top.castShadow = true;
      g.add(top);
      this.scene.add(g);
      return g;
    };

    // Stove (煮麵爐)
    {
      const g = makeBase('stove', steel);
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.28, 14), steel);
      pot.position.set(-0.18, 1.06, 0);
      pot.castShadow = true;
      g.add(pot);
      const water = new THREE.Mesh(
        new THREE.CylinderGeometry(0.21, 0.21, 0.02, 12),
        new THREE.MeshStandardMaterial({ color: 0xffe49e, roughness: 0.25 })
      );
      water.position.set(-0.18, 1.20, 0);
      g.add(water);
      const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.18, 10), brass);
      basket.position.set(0.24, 1.02, 0);
      g.add(basket);
    }

    // Griddle (煎板)
    {
      const g = makeBase('griddle', steel);
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.06, 0.62), darkMetal);
      plate.position.set(0, 0.95, 0);
      g.add(plate);
      const toaster = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.22), steel);
      toaster.position.set(0.36, 1.05, -0.18);
      g.add(toaster);
    }

    // Curry Pot (咖喱鍋)
    {
      const g = makeBase('curry', steel);
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.26, 0.24, 14), darkMetal);
      pot.position.set(0, 1.04, 0);
      pot.castShadow = true;
      g.add(pot);
      const soup = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.02, 14), curryMat);
      soup.position.set(0, 1.16, 0);
      g.add(soup);
    }

    // Espresso Station (咖啡機)
    {
      const g = makeBase('espresso', steel);
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.44, 0.72), darkMetal);
      body.position.set(0.08, 1.14, 0);
      body.castShadow = true;
      g.add(body);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.08, 0.74), brass);
      trim.position.set(0.08, 1.35, 0);
      g.add(trim);
    }

    // Cup Counter (水吧杯架)
    {
      const g = makeBase('cup', steel);
      for (const cz of [-0.26, 0, 0.26]) {
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.065, 0.14, 10), porcelain);
        cup.position.set(0.05, 0.99, cz);
        g.add(cup);
      }
      const rack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.85), brass);
      rack.position.set(0.28, 1.1, 0);
      g.add(rack);
    }

    // Ice Bin (冰櫃)
    {
      const g = makeBase('ice', steel);
      const bin = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.18, 0.76), iceMat);
      bin.position.set(0, 0.99, 0);
      g.add(bin);
    }

    // Prep Board (備餐板)
    {
      const g = makeBase('prep', wood);
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.04, 0.52), new THREE.MeshStandardMaterial({ color: 0xe6be8a, roughness: 0.7 }));
      board.position.set(-0.1, 0.94, 0);
      g.add(board);
      const butterDish = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.14), new THREE.MeshStandardMaterial({ color: 0xffe44d, roughness: 0.4 }));
      butterDish.position.set(0.42, 0.95, -0.22);
      g.add(butterDish);
      const syrup = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.22, 8), new THREE.MeshStandardMaterial({ color: 0x994b00, roughness: 0.3 }));
      syrup.position.set(0.45, 1.03, 0.22);
      g.add(syrup);
    }
  }

  private buildRainAndNeonExterior(): void {
    const streetGeo = new THREE.PlaneGeometry(5.5, ROOM.depth + 5.0);
    streetGeo.rotateX(-Math.PI / 2);
    const streetMat = new THREE.MeshStandardMaterial({
      color: 0x101820,
      roughness: 0.14,
      metalness: 0.45,
    });
    const street = new THREE.Mesh(streetGeo, streetMat);
    street.position.set(ROOM.minX - 2.8, -0.02, ROOM.centerZ);
    this.scene.add(street);

    const neonSignTex = this.createNeonExteriorTexture();
    const neonBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 1.85, 3.4),
      new THREE.MeshStandardMaterial({
        map: neonSignTex,
        emissiveMap: neonSignTex,
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 1.55,
        roughness: 0.3,
      })
    );
    neonBoard.position.set(ROOM.minX - 2.9, 2.35, -0.8);
    this.scene.add(neonBoard);

    const barCyan = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 4.2, 8),
      new THREE.MeshStandardMaterial({
        color: 0x4df5e8,
        emissive: 0x26e6d8,
        emissiveIntensity: 2.2,
      })
    );
    barCyan.rotation.x = Math.PI / 2;
    barCyan.position.set(ROOM.minX - 2.1, 3.1, 3.0);
    this.scene.add(barCyan);

    const barPink = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 3.6, 8),
      new THREE.MeshStandardMaterial({
        color: 0xff62a8,
        emissive: 0xff3b93,
        emissiveIntensity: 2.2,
      })
    );
    barPink.rotation.x = Math.PI / 2;
    barPink.position.set(ROOM.minX - 2.2, 1.45, -4.2);
    this.scene.add(barPink);

    const neonCyan = new THREE.PointLight(0x32ede0, 7.0, 14.0, 1.5);
    neonCyan.position.set(ROOM.minX - 1.2, 2.6, 2.6);
    this.scene.add(neonCyan);

    const neonPink = new THREE.PointLight(0xff4292, 6.8, 14.0, 1.5);
    neonPink.position.set(ROOM.minX - 1.2, 1.9, -3.5);
    this.scene.add(neonPink);

    this.neonLights.push(neonCyan, neonPink);

    const count = 240;
    this.rainPositions = new Float32Array(count * 6);
    for (let i = 0; i < count; i++) {
      const rx = ROOM.minX - 0.35 - Math.random() * 4.5;
      const ry = Math.random() * 5.4;
      const rz = ROOM.minZ - 1.0 + Math.random() * (ROOM.depth + 2.0);
      const idx = i * 6;
      this.rainPositions[idx] = rx;
      this.rainPositions[idx + 1] = ry;
      this.rainPositions[idx + 2] = rz;
      this.rainPositions[idx + 3] = rx - 0.05;
      this.rainPositions[idx + 4] = ry - 0.38;
      this.rainPositions[idx + 5] = rz + 0.07;
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute('position', new THREE.BufferAttribute(this.rainPositions, 3));
    const rainMat = new THREE.LineBasicMaterial({
      color: 0xaad8e6,
      transparent: true,
      opacity: 0.45,
    });
    this.rainLines = new THREE.LineSegments(rainGeo, rainMat);
    this.scene.add(this.rainLines);
  }

  public refreshLocalizedSigns(): void {
    if (this.menuSignCanvas && this.menuSignTex) {
      drawMenuSignCanvas(this.menuSignCanvas);
      this.menuSignTex.needsUpdate = true;
    }
    if (this.neonSignCanvas && this.neonSignTex) {
      drawNeonSignCanvas(this.neonSignCanvas);
      this.neonSignTex.needsUpdate = true;
    }
  }

  private createMenuSignTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 192;
    drawMenuSignCanvas(c);
    this.menuSignCanvas = c;

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this.menuSignTex = tex;
    return tex;
  }

  private createNeonExteriorTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    drawNeonSignCanvas(c);
    this.neonSignCanvas = c;

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this.neonSignTex = tex;
    return tex;
  }

  public getCameraBasisXZ(): { right: THREE.Vector2; forward: THREE.Vector2 } {
    const fwd = new THREE.Vector3();
    this.camera.getWorldDirection(fwd);
    fwd.y = 0;
    fwd.normalize();
    const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
    return {
      right: new THREE.Vector2(right.x, right.z),
      forward: new THREE.Vector2(fwd.x, fwd.z),
    };
  }

  private installCameraControls() {
    const set=(yaw:number,zoom:number)=>{
      const d=document.body.dataset;
      d.yaw=String(Math.max(-25,Math.min(25,yaw)));
      d.zoom=String(Math.max(.8,Math.min(1.45,zoom)));
    };
    window.addEventListener('keydown',(e)=>{
      if(e.ctrlKey||e.altKey||e.metaKey||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;
      if(e.code==='BracketLeft')set(this.cameraYaw-5,this.cameraZoom);
      if(e.code==='BracketRight')set(this.cameraYaw+5,this.cameraZoom);
      if(e.code==='Digit0')set(0,1);
      if(e.code==='Minus'||e.code==='Equal')set(this.cameraYaw,this.cameraZoom+(e.code==='Minus'?-.05:.05));
    });
    this.canvas.addEventListener('wheel',e=>{
      if(!e.ctrlKey)set(this.cameraYaw,this.cameraZoom-Math.sign(e.deltaY)*.05);
    });
  }

  private updateCamera() {
    const d=document.body.dataset;
    const yaw=Number(d.yaw)||0, zoom=Number(d.zoom)||1;
    this.cameraYaw=yaw;
    this.cameraZoom=zoom;
    frameCafe(this.camera,this.sim.player,yaw,zoom);
  }

  public resize(): void {
    const parent = this.canvas.parentElement;
    const w = parent ? parent.clientWidth : window.innerWidth;
    const h = parent ? parent.clientHeight : window.innerHeight;
    if (w <= 0 || h <= 0) return;

    this.camera.aspect = w / h;
    if (this.camera.aspect < 1.15) {
      this.camera.fov = Math.min(60, CAMERA_CONFIG.fov + (1.15 - this.camera.aspect) * 34);
    } else {
      this.camera.fov = CAMERA_CONFIG.fov;
    }
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    if (this.composer && this.bloomPass) {
      try {
        this.composer.setSize(w, h);
        this.bloomPass.setSize(w, h);
      } catch {
        this.composer = null;
        this.bloomPass = null;
      }
    }
  }

  public render(dt: number): void {
    this.elapsed += dt;
    const low=document.body.dataset.low==='1';
    if(this.low!==low){
      this.low=low;
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,low?1:2));
      this.renderer.shadowMap.enabled=!low;
      this.resize();
    }
    this.updateCamera();
    this.updateStreet(this.elapsed);
    this.updateWeatherAndNeon(dt);
    this.syncSimulationVisuals(dt);
    if (this.composer && !this.low) {
      try {
        this.composer.render();
      } catch {
        this.composer = null;
        this.renderer.render(this.scene, this.camera);
      }
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  private updateWeatherAndNeon(dt: number): void {
    const weather=document.body.dataset.weather;
    this.rainLines.visible=weather!=='clear';
    this.rainLines.geometry.setDrawRange(0,this.low?80:weather==='storm'?480:310);
    if(weather==='storm')dt*=1.4;
    const pos = this.rainPositions;
    for (let i = 0; i < pos.length; i += 6) {
      pos[i] -= 0.7 * dt;
      pos[i + 1] -= 8.4 * dt;
      pos[i + 2] += 1.0 * dt;
      pos[i + 3] = pos[i] - 0.05;
      pos[i + 4] = pos[i + 1] - 0.38;
      pos[i + 5] = pos[i + 2] + 0.07;
      if (pos[i + 1] < 0) {
        pos[i] = ROOM.minX - 0.35 - Math.random() * 4.5;
        pos[i + 1] = 5.0 + Math.random() * 0.8;
        pos[i + 2] = ROOM.minZ - 1.0 + Math.random() * (ROOM.depth + 2.0);
        pos[i + 3] = pos[i] - 0.05;
        pos[i + 4] = pos[i + 1] - 0.38;
        pos[i + 5] = pos[i + 2] + 0.07;
      }
    }
    this.rainLines.geometry.attributes.position.needsUpdate = true;

    // Decouple the canvas texture upload from the simulation framerate.
    if(this.elapsed-this.lastWindowDraw<(this.low ? .18 : .055))return;
    dt=this.elapsed-this.lastWindowDraw;
    this.lastWindowDraw=this.elapsed;
    const ctx = this.windowCtx;
    ctx.clearRect(0, 0, 512, 256);
    const grad = ctx.createLinearGradient(0, 0, 512, 256);
    grad.addColorStop(0, 'rgba(26, 62, 74, 0.38)');
    grad.addColorStop(0.5, 'rgba(72, 34, 70, 0.34)');
    grad.addColorStop(1, 'rgba(22, 74, 78, 0.42)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    ctx.fillStyle = 'rgba(255, 76, 152, 0.16)';
    ctx.beginPath();
    ctx.arc(140, 120, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(66, 240, 224, 0.16)';
    ctx.beginPath();
    ctx.arc(360, 95, 52, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(210, 245, 255, 0.58)';
    ctx.lineWidth = 2;
    if(weather!=='clear')for (const drop of this.raindrops) {
      drop.y += drop.speed * dt;
      drop.x += 12 * dt;
      if (drop.y > 265) {
        drop.y = -20;
        drop.x = Math.random() * 512;
      }
      ctx.beginPath();
      ctx.moveTo(drop.x, drop.y);
      ctx.lineTo(drop.x + 2, drop.y + drop.len);
      ctx.stroke();
    }
    this.windowTex.needsUpdate = true;

    if (this.neonLights.length >= 2) {
      this.neonLights[0].intensity = 6.8 + Math.sin(this.elapsed * 3.1) * 0.4;
      this.neonLights[1].intensity = 6.5 + Math.sin(this.elapsed * 4.7 + 1.2) * 0.45;
    }
    if (this.clockMinuteHand) {
      this.clockMinuteHand.rotation.z = -this.elapsed * 0.12;
    }
  }

  private faceBox = new THREE.BoxGeometry();
  private glassesRing = new THREE.TorusGeometry(.049,.008,5,14);
  private smile = new THREE.TorusGeometry(.042,.009,5,10,Math.PI);
  private hat = new THREE.CylinderGeometry(.245,.22,.14,16);

  // Reuse the same silhouettes for a customer's table and checkout appearances.
  private dressCharacter(group:THREE.Group,style:number) {
    const head=group.getObjectByName('Head');
    if(!head)return;
    const dark=new THREE.MeshStandardMaterial({color:0x40222a});
    const mouth=new THREE.Mesh(this.smile,dark);
    mouth.name='Smile';
    mouth.position.set(0,.112,.202);
    mouth.rotation.z=Math.PI;
    mouth.scale.y=.52;
    head.add(mouth);
    if(style<0){
      const cap=new THREE.Mesh(this.hat,new THREE.MeshStandardMaterial({color:style===-1?0xfff7de:0x167567}));
      cap.position.set(0,.414,-.014);
      head.add(cap);
      const brim=new THREE.Mesh(this.faceBox,new THREE.MeshStandardMaterial({color:style===-1?0xc93834:0xf9d08f}));
      brim.position.set(0,.354,.158);
      brim.scale.set(.41,.04,.22);
      head.add(brim);
    } else if(style%3===0){
      for(const side of [-1,1]){
        const lens=new THREE.Mesh(this.glassesRing,dark);
        lens.position.set(side*.069,.178,.211);
        head.add(lens);
      }
      const bridge=new THREE.Mesh(this.faceBox,dark);
      bridge.scale.set(.05,.018,.019);
      bridge.position.set(0,.18,.211);
      head.add(bridge);
    } else if(style%3===1){
      const bow=new THREE.Mesh(this.faceBox,new THREE.MeshStandardMaterial({color:0xfc7768}));
      bow.position.set(.14,.344,.107);
      bow.rotation.z=.35;
      bow.scale.set(.17,.077,.088);
      head.add(bow);
    }
  }

  private getOrCreateCustomerVisual(key: string, shirtColor: number, hairColor: number): CustomerVisual | null {
    let vis = this.customerVisuals.get(key);
    if (!vis && this.templates.customer) {
      const grp = this.templates.customer.clone();
      grp.traverse((obj) => {
        const m = obj as THREE.Mesh;
        if (m.isMesh && m.material) {
          const mat = (m.material as THREE.MeshStandardMaterial).clone();
          if (mat.name === 'ShirtMat') mat.color.setHex(shirtColor);
          if (mat.name === 'HairMat') mat.color.setHex(hairColor);
          m.material = mat;
        }
      });
      this.dressCharacter(grp,key.startsWith('staff_')?-2:shirtColor);
      this.scene.add(grp);
      vis = {
        group: grp,
        armL: grp.getObjectByName('ArmL'),
        armR: grp.getObjectByName('ArmR'),
        legL: grp.getObjectByName('LegL'),
        legR: grp.getObjectByName('LegR'),
        head: grp.getObjectByName('Head'),
        mouth: grp.getObjectByName('Smile'),
      };
      this.customerVisuals.set(key, vis);
    }
    return vis ?? null;
  }

  private poseCustomer(
    vis: CustomerVisual,
    x: number,
    z: number,
    yaw: number,
    isSeated: boolean,
    waving: boolean,
    walkPhase: number
  ): void {
    vis.group.position.set(x, isSeated ? -0.18 : 0, z);
    vis.group.rotation.y = yaw;
    if(vis.head) {
      vis.head.rotation.y=0;
      vis.head.rotation.x=waving?-.19:.07*Math.sin(this.elapsed*2.8+x);
      vis.head.rotation.z=waving ? .1*Math.sin(this.elapsed*5):0;
    }
    if (isSeated) {
      if (vis.legL) vis.legL.rotation.x = -Math.PI / 2;
      if (vis.legR) vis.legR.rotation.x = -Math.PI / 2;
      if (vis.armL) {
        vis.armL.rotation.x = waving ? -2.2 + Math.sin(this.elapsed * 5) * 0.15 : -0.4;
      }
      if (vis.armR) vis.armR.rotation.x = -0.4;
    } else {
      const cSwing = Math.sin(walkPhase) * 0.55;
      if (vis.legL) vis.legL.rotation.x = cSwing;
      if (vis.legR) vis.legR.rotation.x = -cSwing;
      if (vis.armL) vis.armL.rotation.x = waving ? -2.1 + Math.sin(this.elapsed * 5) * 0.15 : -cSwing * 0.6;
      if (vis.armR) vis.armR.rotation.x = cSwing * 0.6;
    }
  }

  private heldVisualKey(held: HeldItem | null): string {
    if (!held) return '';
    if (held.kind === 'bag') return 'bag';
    if (held.kind === 'dish') return held.recipe;
    return held.item;
  }

  private syncSimulationVisuals(dt: number): void {
    // Player transform & pose
    this.playerGroup.position.set(this.sim.player.x, 0, this.sim.player.z);
    this.playerGroup.rotation.y = this.sim.player.yaw;

    const swing = this.sim.player.isMoving ? Math.sin(this.sim.player.walkPhase) * 0.55 : 0;
    if (this.playerLegL) this.playerLegL.rotation.x = swing;
    if (this.playerLegR) this.playerLegR.rotation.x = -swing;

    const held = this.sim.player.heldItem;
    const holding = held !== null;
    if (this.playerArmL) this.playerArmL.rotation.x = holding ? -0.82 : -swing * 0.6;
    if (this.playerArmR) this.playerArmR.rotation.x = holding ? -0.82 : swing * 0.6;
    if (this.playerTray) {
      this.playerTray.visible = holding;
      this.playerTray.position.y = 0.96;
      const nextKey = this.heldVisualKey(held);
      if (nextKey !== this.currentHeldKey) {
        if (this.currentHeldMesh) {
          this.playerTray.remove(this.currentHeldMesh);
          this.currentHeldMesh = undefined;
        }
        this.currentHeldKey = nextKey;
        if (nextKey) {
          const mesh = this.createItemMesh(nextKey);
          mesh.position.set(0, 0.02, 0);
          this.playerTray.add(mesh);
          this.currentHeldMesh = mesh;
        }
      }
    }

    const nearest = this.sim.getNearestInteractable();
    const tray = this.currentHeldMesh?.getWorldPosition(this.trayPoint);
    this.handoff.frame(this.sim, nearest, dt, tray);

    // Tables unlock & dirty dishes
    for (const table of this.sim.tables) {
      const tg = this.tableGroups.get(table.id);
      if (tg) {
        tg.visible = table.unlocked;
        tg.position.set(table.pos.x,0,table.pos.z);
      }
      const dirty = this.tableDirtyVisuals.get(table.id);
      if (dirty) {
        dirty.visible = table.unlocked && table.dirty;
        dirty.position.set(table.pos.x,0,table.pos.z);
      }
    }

    // Group table delivered dishes (2 dynamic items)
    const grp = this.sim.groupTable.group;
    for (let i = 0; i < 2; i++) {
      const wantKey = grp && (grp.status === 'ordered' || grp.status === 'eating') && grp.delivered[i] ? grp.items[i] : '';
      if (wantKey !== this.groupDishKeys[i]) {
        if (this.groupDishVisuals[i]) {
          this.scene.remove(this.groupDishVisuals[i]!);
          this.groupDishVisuals[i] = null;
        }
        this.groupDishKeys[i] = wantKey;
        if (wantKey) {
          const m = this.createItemMesh(wantKey);
          this.scene.add(m);
          this.groupDishVisuals[i] = m;
        }
      }
      const plate = this.groupDishVisuals[i];
      if (grp && plate) {
        const p = this.handoff.position(grp, i, {
          x: GROUP_TABLE_BLUEPRINT.pos.x + (i === 0 ? -0.35 : 0.35),
          y: 0.78, z: GROUP_TABLE_BLUEPRINT.pos.z - 0.05,
        });
        plate.position.set(p.x,p.y,p.z);
      }
    }

    // Station ready dish previews
    for (const sid of STATION_IDS) {
      const st = this.sim.stations[sid];
      this.stationModels.get(sid)?.position.set(st.pos.x,0,st.pos.z);
      const wantKey = st.status === 'ready' ? this.heldVisualKey(st.outputItem) : '';
      const existing = this.stationReadyMeshes[sid];
      if (!wantKey) {
        if (existing) {
          this.scene.remove(existing.mesh);
          delete this.stationReadyMeshes[sid];
        }
      } else if (!existing || existing.key !== wantKey) {
        if (existing) this.scene.remove(existing.mesh);
        const mesh = this.createItemMesh(wantKey);
        mesh.position.set(st.pos.x, 0.96, st.pos.z);
        this.scene.add(mesh);
        this.stationReadyMeshes[sid] = { key: wantKey, mesh };
      }
    }

    // Nearest interactable highlight ring
    if (nearest) {
      this.highlightRing.visible = true;
      this.highlightRing.position.set(nearest.worldX, 0.04, nearest.worldZ);
      const pulse = 1 + Math.sin(this.elapsed * 6.0) * 0.06;
      this.highlightRing.scale.setScalar(nearest.ringRadius * pulse);
    } else {
      this.highlightRing.visible = false;
    }

    const activeKeys = new Set<string>();

    const workers=this.sim.staff;
    workers.forEach((worker,i)=>{
      const key='staff_'+worker.role+'_'+i;
      activeKeys.add(key);
      const vis=this.getOrCreateCustomerVisual(key,[0x207e6d,0xd3622d,0x347eb7][i%3],0x3b251d);
      if(!vis)return;
      const dx=worker.x-vis.group.position.x,dz=worker.z-vis.group.position.z;
      const moving=Math.hypot(dx,dz)>.001;
      this.poseCustomer(vis,worker.x,worker.z,moving?Math.atan2(dx,dz):vis.group.rotation.y,false,false,moving?this.elapsed*9:0);
    });

    // Dine-in customers
    for (const table of this.sim.tables) {
      const c = table.customer;
      if (!c) continue;
      const key = `dine_${c.id}`;
      activeKeys.add(key);
      const vis = this.getOrCreateCustomerVisual(key, c.shirtColor, c.hairColor);
      if (vis) {
        const isSeated = c.status === 'waiting_order' || c.status === 'ordered' || c.status === 'eating';
        this.poseCustomer(vis, c.pos.x, c.pos.z, c.yaw, isSeated, c.status === 'waiting_order', c.walkPhase);

        if(vis.mouth)vis.mouth.rotation.z=Math.PI;
        if(c.status==='eating'){
          const bite=Math.max(0,Math.sin(this.elapsed*3));
          if(vis.armR)vis.armR.rotation.x=-.55-bite*.95;
          if(vis.head)vis.head.rotation.x=.3*bite;
        }else if(c.status==='ordered' && c.patience<c.maxPatience*.24){
          if(vis.mouth)vis.mouth.rotation.z=0;
          if(vis.head)vis.head.rotation.y=.48*Math.sin(this.elapsed*7);
          if(vis.armR)vis.armR.rotation.x=-1+.3*Math.sin(this.elapsed*11);
        }

        if (c.status === 'eating' && !vis.servedDish) {
          const dishObj = this.createItemMesh(c.recipe);
          this.scene.add(dishObj);
          vis.servedDish = dishObj;
        } else if (c.status !== 'eating' && vis.servedDish) {
          this.scene.remove(vis.servedDish);
          vis.servedDish = undefined;
        }
        if (vis.servedDish) {
          const p = this.handoff.position(c, 0, {x:table.pos.x + 0.08, y:0.75, z:table.pos.z - 0.12});
          vis.servedDish.position.set(p.x,p.y,p.z);
        }
      }
    }

    // Group table customers
    if (grp) {
      const isSeated = grp.status === 'waiting_order' || grp.status === 'ordered' || grp.status === 'eating';
      grp.members.forEach((m, idx) => {
        const key = `grp_${grp.id}_${idx}`;
        activeKeys.add(key);
        const vis = this.getOrCreateCustomerVisual(key, m.shirtColor, m.hairColor);
        if (vis) {
          const mx = grp.pos.x + m.offsetX;
          const mz = grp.pos.z + (isSeated ? 0 : idx * 0.35);
          this.poseCustomer(
            vis,
            mx,
            mz,
            grp.yaw,
            isSeated,
            grp.status === 'waiting_order' && idx === 0,
            grp.walkPhase + idx * 1.2
          );
        }
      });
    }

    // Exit Cash Register checkout queue customers
    for (const bill of this.sim.checkoutQueue) {
      bill.members.forEach((m, idx) => {
        const key = `chk_${bill.id}_${idx}`;
        activeKeys.add(key);
        const vis = this.getOrCreateCustomerVisual(key, m.shirtColor, m.hairColor);
        if (vis) {
          const standing = bill.status === 'waiting_checkout';
          const mx = bill.pos.x + m.offsetX;
          const mz = bill.pos.z + (idx === 1 ? 0.25 : 0);
          this.poseCustomer(
            vis,
            mx,
            mz,
            bill.yaw,
            false,
            bill.status === 'waiting_checkout' && bill.queueSlot === 0 && idx === 0,
            standing ? 0 : bill.walkPhase + idx * 1.1
          );
        }
      });
    }

    // Takeaway customers
    for (const tw of this.sim.takeawayCustomers) {
      const key = `tw_${tw.id}`;
      activeKeys.add(key);
      const vis = this.getOrCreateCustomerVisual(key, tw.shirtColor, tw.hairColor);
      if (vis) {
        const waving = tw.status === 'waiting_order';
        const standing = tw.status === 'waiting_order' || tw.status === 'waiting_pickup';
        this.poseCustomer(vis, tw.pos.x, tw.pos.z, tw.yaw, false, waving, standing ? 0 : tw.walkPhase);
      }
    }

    // Cleanup departed visuals
    for (const [key, vis] of this.customerVisuals.entries()) {
      if (!activeKeys.has(key)) {
        this.scene.remove(vis.group);
        if (vis.servedDish) this.scene.remove(vis.servedDish);
        // Customer instances own their recolored materials, but share template geometry/maps.
        vis.group.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (mesh.isMesh && !Array.isArray(mesh.material)) mesh.material.dispose();
        });
        this.customerVisuals.delete(key);
      }
    }
  }
}

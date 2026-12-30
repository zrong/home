export async function loadRig(spec, raw, gl, url) {
  const am = new spine.webgl.AssetManager(gl);
  const atlas = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(Error("图集加载超时")), 20000);
    am.loadTextureAtlas(
      url(spec.atlas),
      (p, a) => {
        clearTimeout(timer);
        resolve(a);
      },
      (p, e) => {
        clearTimeout(timer);
        reject(Error(e));
      },
    );
  });
  const data = new spine.SkeletonJson(new spine.AtlasAttachmentLoader(atlas)).readSkeletonData(raw);
  return { data, atlas };
}

let loading;
export function runtime() {
  return (loading ??= new Promise((ok, fail) => {
    const script = document.createElement("script");
    script.src = new URL("./vendor/spine-webgl.js", import.meta.url);
    script.onload = ok;
    script.onerror = () => fail(Error("Spine 3.8 运行时加载失败"));
    document.head.append(script);
  }));
}

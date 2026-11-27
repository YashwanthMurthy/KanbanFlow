<script setup>
</script>

<template>
  <RouterView />
</template>

<style>
:root {
  font-family: Inter, "Segoe UI", system-ui, -apple-system, sans-serif;
  color: #242136;
  background: #f7f7fb;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

* { box-sizing: border-box; }

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
  background: #f7f7fb;
}

button, input, textarea, select { font: inherit; }
button, a, [role="button"] { cursor: pointer; }

.auth-page {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 52% 48%;
  background: white;
}
.auth-preview {
  position: relative;
  overflow: hidden;
  background: linear-gradient(145deg, #7568e7 0%, #9581df 55%, #b4a0e9 100%);
  color: white;
  padding: 42px 54px;
}
.auth-preview::after {
  content: "";
  position: absolute;
  width: 380px;
  height: 380px;
  border-radius: 50%;
  right: -220px;
  bottom: -180px;
  background: rgba(255, 255, 255, .10);
}
.preview-brand, .mobile-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 800;
}
.preview-brand span, .mobile-brand span {
  display: grid;
  width: 38px;
  height: 38px;
  border-radius: 11px;
  place-items: center;
  background: rgba(255,255,255,.16);
}
.preview-copy { margin-top: 12vh; max-width: 480px; }
.preview-copy .eyebrow { margin: 0 0 12px; text-transform: uppercase; letter-spacing: .16em; font-size: 12px; font-weight: 800; opacity: .75; }
.preview-copy h1 { margin: 0; max-width: 460px; font-size: clamp(38px, 4vw, 58px); line-height: 1.04; letter-spacing: -.045em; }
.preview-copy > p:last-child { margin-top: 18px; color: rgba(255,255,255,.78); font-size: 17px; }
.preview-board {
  position: absolute;
  left: 54px;
  right: -60px;
  bottom: -40px;
  height: 280px;
  display: grid;
  grid-template-columns: repeat(3, 180px);
  gap: 14px;
  border-radius: 18px 18px 0 0;
  background: rgba(248,248,253,.96);
  padding: 18px;
  color: #373349;
  box-shadow: 0 -10px 40px rgba(52,45,111,.18);
  transform: rotate(-2deg);
}
.preview-column { min-width: 0; }
.preview-heading { height: 30px; display: flex; align-items: center; gap: 7px; font-size: 12px; font-weight: 800; }
.preview-heading span { width: 8px; height: 8px; border-radius: 50%; background: #aaa5b9; }
.preview-heading.purple span { background: #7569e8; }
.preview-heading.green span { background: #55ad93; }
.preview-task {
  height: 74px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  border: 1px solid #efedf5;
  border-radius: 12px;
  background: white;
  margin-bottom: 9px;
  padding: 13px;
  box-shadow: 0 5px 14px rgba(62,56,91,.05);
  font-size: 12px;
}
.preview-task.short { height: 58px; }
.preview-task.active { border-left: 3px solid #7569e8; }
.preview-task small { color: #aaa6b5; }
.preview-avatar { align-self: flex-end; display: grid; width: 26px; height: 26px; border-radius: 50%; place-items: center; background: #ddd8ff; color: #685bc9; font-size: 9px; }
.auth-form-wrap { display: grid; place-items: center; padding: 40px; }
.auth-form { width: min(420px, 100%); }
.auth-form h2 { margin: 0 0 8px; font-size: 36px; letter-spacing: -.035em; }
.auth-form > p { margin: 0 0 32px; color: #858195; }
.auth-form label, .label-row { display: block; margin: 18px 0 8px; color: #514d63; font-size: 13px; font-weight: 800; }
.label-row { display: flex; align-items: center; justify-content: space-between; }
.label-row label { margin: 0; }
.text-button { border: 0; background: none; color: #7163dc; font-size: 12px; font-weight: 800; }
.input-shell {
  height: 50px;
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1px solid #e7e4ee;
  border-radius: 12px;
  background: white;
  padding: 0 14px;
  color: #aaa6b7;
  transition: border .15s, box-shadow .15s;
}
.input-shell:focus-within { border-color: #8172e8; box-shadow: 0 0 0 4px rgba(129,114,232,.10); }
.input-shell input { width: 100%; border: 0; outline: 0; color: #373447; background: transparent; }
.input-shell button { border: 0; background: none; color: #aaa6b7; }
.auth-error { margin: 12px 0 0 !important; color: #c75d59 !important; font-size: 13px; }
.auth-submit {
  width: 100%;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: 0;
  border-radius: 12px;
  margin-top: 24px;
  background: #7367e8;
  color: white;
  font-weight: 800;
  box-shadow: 0 12px 24px rgba(115,103,232,.22);
}
.switch-auth { margin: 24px 0 0 !important; text-align: center; color: #77738a !important; }
.switch-auth a { color: #7163dc; font-weight: 800; text-decoration: none; }
.mobile-brand { display: none; color: #4c4664; margin-bottom: 34px; }
.mobile-brand span { background: #7367e8; color: white; }
.register-page { grid-template-columns: 44% 56%; }

.modal-backdrop {
  position: fixed;
  z-index: 100;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgba(31, 28, 48, .38);
  backdrop-filter: blur(6px);
}
.reset-modal {
  position: relative;
  width: min(420px, calc(100% - 32px));
  border-radius: 18px;
  background: white;
  padding: 28px;
  text-align: center;
  box-shadow: 0 24px 70px rgba(31, 28, 58, .24);
}
.reset-close { position:absolute;right:14px;top:14px;width:34px;height:34px;border:0;border-radius:9px;background:#f5f4f8;color:#77738a }
.reset-icon { display:grid;width:58px;height:58px;margin:4px auto 16px;border-radius:16px;place-items:center;background:#eeebff;color:#7367e8;font-size:24px }
.reset-modal h2 { margin:0 0 8px;font-size:26px }.reset-modal p{margin:0 0 20px;color:#858195;font-size:13px}.reset-modal label{display:block;margin:12px 0 7px;text-align:left;font-size:12px;font-weight:800}.reset-modal input{width:100%;height:48px;border:1px solid #e7e4ed;border-radius:10px;outline:0;padding:0 12px}

@media (max-width: 900px) {
  .auth-page { grid-template-columns: 1fr; }
  .auth-preview { display: none; }
  .auth-form-wrap { min-height: 100vh; }
  .mobile-brand { display: flex; }
}
</style>

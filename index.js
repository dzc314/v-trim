const vTrim = {
  mounted(el) {
    // 查找实际的 input 或 textarea 元素，支持 el-input 等 UI 库组件
    const isInput = el.tagName === 'INPUT';
    const isTextarea = el.tagName === 'TEXTAREA';
    const inputEl = isInput || isTextarea ? el : el.querySelector('input, textarea');
    if (inputEl) {
      const handleBlur = () => {
        if (inputEl.value) {
          inputEl.value = inputEl.value.trim();
          // 触发 input 事件，确保双向绑定更新
          inputEl.dispatchEvent(new Event('input'));
        }
      };
      inputEl.addEventListener('blur', handleBlur);
      // 存储事件监听器，以便在卸载时移除
      el._vTrimBlurHandler = handleBlur;
    }
  },
  unmounted(el) {
    // 查找实际的 input 或 textarea 元素
    const isInput = el.tagName === 'INPUT';
    const isTextarea = el.tagName === 'TEXTAREA';
    const inputEl = isInput || isTextarea ? el : el.querySelector('input, textarea');
    if (inputEl && el._vTrimBlurHandler) {
      inputEl.removeEventListener('blur', el._vTrimBlurHandler);
      delete el._vTrimBlurHandler;
    }
  }
};

// 导出指令
export default vTrim;

// 导出插件安装方法
export function install(app) {
  app.directive('trim', vTrim);
}
import html2canvas from 'html2canvas';

export async function captureApplicationScreenshot({
  excludeSelectors = ['[data-support-overlay="true"]'],
} = {}) {
  const target = document.body;
  if (!target) {
    throw new Error('Unable to capture screenshot: application body is unavailable.');
  }

  const canvas = await html2canvas(target, {
    useCORS: true,
    allowTaint: false,
    logging: false,
    scale: Math.min(window.devicePixelRatio || 1, 2),
    windowWidth: document.documentElement.clientWidth,
    windowHeight: document.documentElement.clientHeight,
    ignoreElements: (element) => {
      if (!element?.closest) return false;
      return excludeSelectors.some((selector) => Boolean(element.closest(selector)));
    },
  });

  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob(
      (result) => (result ? resolve(result) : reject(new Error('Screenshot capture failed.'))),
      'image/png',
      0.92
    );
  });

  const file = new File([blob], `support-screenshot-${Date.now()}.png`, { type: 'image/png' });
  file.isScreenshot = true;
  file.previewUrl = URL.createObjectURL(blob);
  return file;
}

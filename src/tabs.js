/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const c = typeof current === 'string' ? current.trim().toLowerCase() : 'all';
  const sel = c === 'active' || c === 'done' ? c : 'all';
  const done = tasks.filter(t => t.done === true).length;
  const items = [
    ['all', 'Tất cả', tasks.length],
    ['active', 'Đang làm', tasks.length - done],
    ['done', 'Đã xong', done],
  ];
  return items
    .map(([key, label, n]) => (key === sel ? `[${label} (${n})]` : `${label} (${n})`))
    .join(' · ');
}
module.exports = { renderTabs };

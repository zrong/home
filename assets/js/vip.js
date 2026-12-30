document.addEventListener('DOMContentLoaded', function () {
  const AID = (window.AID_BASE || '').replace(/\/+$/, '');
  const current = new URL(window.location.href);
  const match = current.pathname.match(/^\/(?:en\/)?vip\/res\/([1-9]\d*)\/?$/);
  const requested = match?.[1] || current.searchParams.get('res');
  const target = /^[1-9]\d*$/.test(requested) && Number.isSafeInteger(Number(requested)) ? Number(requested) : null;
  const elements = {
    app: document.getElementById('vip-app'),
    intro: document.getElementById('vip-intro'),
    flow: document.getElementById('vip-flow'),
    authSection: document.getElementById('vip-auth-section'),
    accountNumber: document.querySelector('#vip-account-section .vip-section-number'),
    resourcesSection: document.getElementById('vip-resources-section'),
    resourcesNumber: document.querySelector('#vip-resources-section .vip-section-number'),
    loading: document.getElementById('vip-loading'),
    login: document.getElementById('vip-login'),
    loginForm: document.getElementById('vip-login-form'),
    email: document.getElementById('vip-email'),
    requestButton: document.getElementById('vip-request-button'),
    requestMessage: document.getElementById('vip-request-message'),
    pageMessage: document.getElementById('vip-page-message'),
    accountEmpty: document.getElementById('vip-account-empty'),
    account: document.getElementById('vip-account'),
    accountEmail: document.getElementById('vip-account-email'),
    accountStatus: document.getElementById('vip-account-status'),
    accountDescription: document.getElementById('vip-account-description'),
    logoutButton: document.getElementById('vip-logout-button'),
    resourcesLocked: document.getElementById('vip-resources-locked'),
    resources: document.getElementById('vip-resources'),
    resourceMessage: document.getElementById('vip-resource-message'),
    resourcesRetry: document.getElementById('vip-resources-retry'),
    resourcesEmpty: document.getElementById('vip-resources-empty'),
    toggleAll: document.getElementById('vip-toggle-all'),
    count: document.getElementById('vip-resource-count'),
    resourceList: document.getElementById('vip-resource-list'),
  };

  const statusText = {
    active: {
      label: window.homeText('VIP 已生效'),
      description: window.homeText('会员状态有效，可下载下方资源。'),
    },
    pending: {
      label: window.homeText('待开通'),
      description: window.homeText('邮箱已验证，VIP 尚未开通，暂不能下载资源。'),
    },
    disabled: {
      label: window.homeText('已停用'),
      description: window.homeText('当前 VIP 已停用，暂不能下载资源。'),
    },
    expired: {
      label: window.homeText('已过期'),
      description: window.homeText('当前 VIP 已过期，暂不能下载资源。'),
    },
  };

  let sessionVersion = 0;
  let currentStatus = 'loading';
  let cooldownTimer = null;
  let cooldownRemaining = 0;
  let loginRedirect = null;

  function setMessage(element, text, type) {
    element.textContent = text || '';
    element.hidden = !text;
    if (text && type) element.dataset.type = type;
    else delete element.dataset.type;
  }

  function clearResourceView() {
    setMessage(elements.resourceMessage, '');
    elements.resourcesRetry.hidden = true;
    elements.resourcesEmpty.hidden = true;
    summaryObserver.disconnect();
    elements.toggleAll.hidden = true;
    elements.count.textContent = '';
    elements.resourceList.hidden = true;
    elements.resourceList.textContent = '';
  }

  function setAuthenticatedLayout(authenticated) {
    elements.app.classList.toggle('is-authenticated', authenticated);
    elements.intro.hidden = authenticated;
    elements.flow.hidden = authenticated;
    elements.authSection.hidden = authenticated;
    elements.accountNumber.hidden = authenticated;
    elements.resourcesNumber.hidden = authenticated;
  }

  function renderLoggedOut() {
    currentStatus = 'signed-out';
    setAuthenticatedLayout(false);
    elements.resourcesSection.hidden = false;
    elements.loading.hidden = true;
    elements.login.hidden = false;
    elements.account.hidden = true;
    elements.accountDescription.hidden = true;
    elements.accountEmpty.textContent = window.homeText('验证邮箱后，这里会显示会员状态。');
    elements.accountEmpty.hidden = false;
    elements.resources.hidden = true;
    elements.resourcesLocked.textContent = window.homeText('VIP 生效后，这里会显示可下载资源。');
    elements.resourcesLocked.hidden = false;
    clearResourceView();
  }

  function renderAuthenticated(data, version) {
    const knownStatus = Object.prototype.hasOwnProperty.call(statusText, data.status);
    const status = knownStatus ? statusText[data.status] : {
      label: window.homeText('状态不可用'),
      description: window.homeText('暂时无法识别会员状态，请稍后刷新页面重试。'),
    };

    currentStatus = knownStatus ? data.status : 'unknown';
    setAuthenticatedLayout(true);
    elements.loading.hidden = true;
    elements.login.hidden = true;
    elements.accountEmpty.hidden = true;
    elements.account.hidden = false;
    elements.accountEmail.textContent = data.email;
    elements.accountStatus.textContent = status.label;
    elements.accountStatus.dataset.status = knownStatus ? data.status : 'unknown';
    elements.accountDescription.textContent = status.description;
    elements.accountDescription.hidden = currentStatus === 'active';
    clearResourceView();

    if (currentStatus === 'active') {
      elements.resourcesSection.hidden = false;
      elements.resourcesLocked.hidden = true;
      elements.resources.hidden = false;
      loadDownloads(version);
    } else {
      elements.resourcesSection.hidden = true;
      elements.resources.hidden = true;
      elements.resourcesLocked.hidden = true;
    }
  }

  async function api(path, options = {}) {
    const headers = Object.assign({ Accept: 'application/json' }, options.headers || {});
    if (options.body && !headers['Content-Type']) headers['Content-Type'] = 'application/json';

    const response = await fetch(AID + path, Object.assign({}, options, {
      headers,
      credentials: 'include',
    }));
    const text = await response.text();
    let data = null;
    let parsed = false;

    if (text) {
      try {
        data = JSON.parse(text);
        parsed = true;
      } catch (error) {
        data = null;
      }
    }

    if (!response.ok) {
      const error = new Error('API request failed');
      error.status = response.status;
      throw error;
    }
    if (text && !parsed) throw new Error('Invalid API response');
    return data;
  }

  function handleSessionExpired() {
    sessionVersion += 1;
    renderLoggedOut();
    setMessage(elements.pageMessage, window.homeText('登录状态已失效，请重新验证邮箱。'), 'error');
  }

  async function loadMe() {
    const version = ++sessionVersion;
    currentStatus = 'loading';
    elements.app.setAttribute('aria-busy', 'true');
    elements.loading.hidden = false;
    elements.login.hidden = true;
    elements.account.hidden = true;
    elements.accountEmpty.textContent = window.homeText('正在读取会员状态…');
    elements.accountEmpty.hidden = false;
    elements.resourcesSection.hidden = false;
    elements.resources.hidden = true;
    elements.resourcesLocked.textContent = window.homeText('读取会员状态后，这里会显示可下载资源。');
    elements.resourcesLocked.hidden = false;
    clearResourceView();

    try {
      const data = await api('/api/vip/me');
      if (version !== sessionVersion) return;
      if (!data || typeof data.authenticated !== 'boolean') throw new Error('Invalid member response');

      if (!data.authenticated) {
        renderLoggedOut();
        if (loginRedirect === 'success') {
          setMessage(elements.pageMessage, window.homeText('未能建立登录会话，请重新获取登录邮件。'), 'error');
        }
      } else if (typeof data.email !== 'string' || !data.email) {
        throw new Error('Invalid member identity');
      } else {
        renderAuthenticated(data, version);
        if (loginRedirect === 'success') {
          setMessage(elements.pageMessage, window.homeText('登录成功，已读取会员状态。'), 'success');
        }
      }
    } catch (error) {
      if (version !== sessionVersion) return;
      renderLoggedOut();
      setMessage(elements.pageMessage, window.homeText('暂时无法检查登录状态，请检查网络后刷新页面重试。'), 'error');
    } finally {
      if (version === sessionVersion) elements.app.setAttribute('aria-busy', 'false');
      loginRedirect = null;
    }
  }

  function updateCooldown() {
    if (cooldownRemaining > 0) {
      elements.requestButton.disabled = true;
      elements.requestButton.textContent = window.homeText('重新发送（%s 秒）').replace('%s', cooldownRemaining);
      return;
    }

    if (cooldownTimer) clearInterval(cooldownTimer);
    cooldownTimer = null;
    elements.requestButton.disabled = false;
    elements.requestButton.textContent = window.homeText('发送登录邮件');
  }

  function startCooldown() {
    if (cooldownTimer) clearInterval(cooldownTimer);
    cooldownRemaining = 60;
    updateCooldown();
    cooldownTimer = setInterval(function () {
      cooldownRemaining -= 1;
      updateCooldown();
    }, 1000);
  }

  async function requestLogin(event) {
    event.preventDefault();
    if (elements.requestButton.disabled) return;
    if (!elements.loginForm.checkValidity()) {
      elements.loginForm.reportValidity();
      return;
    }

    const email = elements.email.value.trim();
    elements.requestButton.disabled = true;
    elements.requestButton.textContent = window.homeText('正在发送…');
    setMessage(elements.requestMessage, window.homeText('正在请求发送登录邮件…'));

    try {
      await api('/api/vip/auth/request', {
        method: 'POST',
        body: JSON.stringify({ email, res: target, lang: document.documentElement.lang }),
      });
      setMessage(
        elements.requestMessage,
        window.homeText('如果该邮箱可以接收登录邮件，我们已发送登录链接。请检查收件箱和垃圾邮件文件夹。'),
        'success'
      );
      startCooldown();
    } catch (error) {
      if (error.status === 429) {
        setMessage(elements.requestMessage, window.homeText('请求过于频繁，请 1 分钟后再试。'), 'error');
        startCooldown();
      } else if (error.status === 503) {
        setMessage(elements.requestMessage, window.homeText('邮件服务暂时不可用，请稍后再试。'), 'error');
      } else if (error.status === 400 || error.status === 422) {
        setMessage(elements.requestMessage, window.homeText('邮箱地址未通过校验，请检查后重试。'), 'error');
      } else {
        setMessage(elements.requestMessage, window.homeText('发送失败，请检查网络后稍后再试。'), 'error');
      }
    } finally {
      if (cooldownRemaining <= 0) {
        elements.requestButton.disabled = false;
        elements.requestButton.textContent = window.homeText('发送登录邮件');
      }
    }
  }

  async function logout() {
    if (elements.logoutButton.disabled) return;
    elements.logoutButton.disabled = true;
    setMessage(elements.pageMessage, window.homeText('正在退出登录…'));

    try {
      await api('/api/vip/auth/logout', { method: 'POST' });
      sessionVersion += 1;
      renderLoggedOut();
      setMessage(elements.pageMessage, window.homeText('已退出登录。'), 'success');
    } catch (error) {
      if (error.status === 401) {
        sessionVersion += 1;
        renderLoggedOut();
        setMessage(elements.pageMessage, window.homeText('当前登录状态已结束。'), 'success');
      } else {
        setMessage(elements.pageMessage, window.homeText('退出失败，请检查网络后稍后再试。'), 'error');
      }
    } finally {
      elements.logoutButton.disabled = false;
    }
  }

  function formatSize(value) {
    if (typeof value === 'string' && value.trim() && !Number.isFinite(Number(value))) {
      return value.trim();
    }
    if (value == null || value === '') return '';
    const size = Number(value);
    if (!Number.isFinite(size) || size < 0) return '';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    let amount = size;
    let unit = 0;
    while (amount >= 1024 && unit < units.length - 1) {
      amount /= 1024;
      unit += 1;
    }
    const digits = unit === 0 || amount >= 10 ? 0 : 2;
    return `${Number(amount.toFixed(digits))} ${units[unit]}`;
  }

  function formatUploadTime(value) {
    const timestamp = typeof value === 'string' && value.trim() ? Number(value) : value;
    if (typeof timestamp !== 'number' || !Number.isFinite(timestamp) || timestamp <= 0) return '';
    const date = new Date((timestamp + 8 * 3600) * 1000);
    if (!Number.isFinite(date.getTime())) return '';
    const pad = function (value) { return String(value).padStart(2, '0'); };
    const day = `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
    return `${day} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}`;
  }

  const icons = {
    copy: 'M8 8h12v13H8z M15 5V3H3v13h2',
    check: 'm4 12 5 5L20 6',
    download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
    update: 'M4 11a8 8 0 1 1 2 6M4 5v6h6M12 7v5l3 2',
    arrow: 'm6 9 6 6 6-6',
  };

  function icon(key) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', icons[key]);
    svg.append(path);
    return svg;
  }

  function node(tag, className, text = '') {
    const el = document.createElement(tag);
    el.className = className;
    el.textContent = text;
    return el;
  }

  function setAction(button, key, label, name) {
    button.title = window.homeText(label);
    button.setAttribute('aria-label', button.title + ' ' + name);
    button.replaceChildren(icon(key), node('span', 'vip-action-label', button.title));
  }

  function formatType(item) {
    const mime = String(item.mime || '').split(';')[0].toLowerCase();
    const known = {
      'application/x-zip-compressed': 'ZIP', 'application/x-7z-compressed': '7Z',
      'application/vnd.rar': 'RAR', 'application/x-rar-compressed': 'RAR',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'DOCX',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'XLSX',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'PPTX',
      'text/plain': 'TXT', 'audio/mpeg': 'MP3', 'video/quicktime': 'MOV',
    };
    const ext = String(item.filename || item.name).match(/\.([a-z0-9]{1,8})$/i);
    const subtype = mime.match(/\/(?:x-)?([a-z0-9]{1,10})$/);
    return known[mime] || (ext?.[1] || subtype?.[1] || '').toUpperCase();
  }

  function updateAllButton() {
    const buttons = elements.resourceList.querySelectorAll('.vip-disclosure:not([hidden])');
    elements.toggleAll.hidden = !buttons.length;
    const open = buttons.length > 0 && Array.from(buttons).every(b => b.getAttribute('aria-expanded') === 'true');
    elements.toggleAll.setAttribute('aria-expanded', String(open));
    elements.toggleAll.replaceChildren(window.homeText(open ? '全部收起' : '全部展开'), icon('arrow'));
  }

  function setExpanded(button, open) {
    const card = button.closest('li');
    const panel = card.querySelector('.vip-details');
    panel.inert = !open;
    button.setAttribute('aria-expanded', String(open));
    button.replaceChildren(window.homeText(open ? '收起' : '展开'), icon('arrow'));
    card.classList.toggle('is-open', open);
  }

  elements.toggleAll.addEventListener('click', () => {
    const open = elements.toggleAll.getAttribute('aria-expanded') !== 'true';
    elements.resourceList.querySelectorAll('.vip-disclosure:not([hidden])')
      .forEach(button => setExpanded(button, open));
    updateAllButton();
  });

  // 与整行宽度比较，避免展开按钮本身占用空间导致误判。
  const summaryObserver = new ResizeObserver(entries => {
    for (const { target: row } of entries) {
      const button = row.querySelector('button');
      if (!row.clientWidth) continue;
      const short = row.querySelector('.vip-summary-text').scrollWidth <= row.clientWidth;
      if (short && button.getAttribute('aria-expanded') === 'true') setExpanded(button, false);
      button.hidden = short;
    }
    updateAllButton();
  });

  function addDescription(card, item, updated) {
    const html = typeof item.description_html === 'string' && item.description_html.trim();
    const description = node('div', 'vip-resource-description');
    if (html) {
      // 只接受 aid 受限渲染器生成的 HTML，摘要和纯文本回退均不解析 Markdown。
      description.classList.add('vip-markdown');
      description.innerHTML = html;
    } else {
      description.classList.add('vip-resource-description-text');
      description.textContent = typeof item.description === 'string' ? item.description.trim() : '';
    }
    const summary = Array.from(description.childNodes, n => n.textContent).join(' ').replace(/\s+/g, ' ').trim();
    if (!summary && !description.querySelector('img')) return;

    const panel = node('div', 'vip-details');
    panel.id = 'vip-details-' + item.dl_id;
    const body = node('div', 'vip-details-body');
    body.append(description);
    const times = node('div', 'vip-times');
    for (const [label, value] of [['上传时间：%s', formatUploadTime(item.uploaded_at)], ['更新时间：%s', updated]]) {
      if (value) times.append(node('span', '', window.homeText(label).replace('%s', value)));
    }
    if (times.childElementCount) body.append(times);
    panel.append(body);

    const row = node('div', 'vip-summary');
    const preview = node('span', 'vip-summary-text', summary || window.homeText('查看说明'));
    const button = node('button', 'vip-disclosure');
    button.type = 'button';
    button.setAttribute('aria-controls', panel.id);
    button.addEventListener('click', () => {
      setExpanded(button, button.getAttribute('aria-expanded') !== 'true');
      updateAllButton();
      if (!card.classList.contains('is-open') && card.getBoundingClientRect().top < 0) {
        card.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    });
    row.append(preview, button);
    card.append(panel, row);
    setExpanded(button, card.classList.contains('vip-target'));
    if (!description.querySelector(':not(p), p + p') && !description.textContent.trim().includes('\n')) {
      summaryObserver.observe(row);
    }
  }

  function createResourceItem(item) {
    const card = node('li', 'vip-resource-item');
    if (target === Number(item.dl_id)) {
      card.classList.add('vip-target');
      card.tabIndex = -1;
    }
    const header = node('div', 'vip-resource-header');
    const tools = node('div', 'vip-resource-tools');
    const tags = node('div', 'vip-tags');
    const updated = formatUploadTime(item.updated_at || item.uploaded_at);
    if (updated) {
      const date = node('span', 'vip-tag vip-date');
      date.title = window.homeText('更新时间：%s').replace('%s', updated);
      date.setAttribute('aria-label', date.title);
      const day = updated.slice(0, 10);
      const year = new Date(Date.now() + 8 * 3600000).getUTCFullYear();
      date.append(icon('update'));
      if (day.startsWith(year + '-')) {
        date.append(node('span', 'vip-year', day.slice(0, 5)), day.slice(5));
      } else date.append(day);
      tags.append(date);
    }
    for (const value of [formatSize(item.size), formatType(item)]) {
      if (value) tags.append(node('span', 'vip-tag', value));
    }
    const download = node('button', 'vip-button vip-resource-download');
    const copy = node('button', 'vip-button vip-button-secondary vip-share');
    copy.type = download.type = 'button';
    setAction(download, 'download', '下载', item.name);
    setAction(copy, 'copy', '复制链接', item.name);
    download.addEventListener('click', () => startDownload(item, download));
    const share = new URL((current.pathname.startsWith('/en/') ? '/en' : '') +
      '/vip/res/' + encodeURIComponent(item.dl_id), current.origin);
    let reset;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(share.href);
        setAction(copy, 'check', '已复制', item.name);
        clearTimeout(reset);
        reset = setTimeout(() => setAction(copy, 'copy', '复制链接', item.name), 1600);
      } catch {
        window.prompt(window.homeText('复制链接'), share.href);
      }
    });
    if (tags.childElementCount) tools.append(tags);
    tools.append(copy, download);
    header.append(node('h3', 'vip-resource-name', item.name), tools);
    card.append(header);
    addDescription(card, item, updated);
    return card;
  }

  async function loadDownloads(version) {
    if (version !== sessionVersion || currentStatus !== 'active') return;
    clearResourceView();
    elements.resources.setAttribute('aria-busy', 'true');
    setMessage(elements.resourceMessage, window.homeText('正在加载资源…'));

    try {
      const data = await api('/api/vip/downloads');
      if (version !== sessionVersion || currentStatus !== 'active') return;
      if (!Array.isArray(data)) throw new Error('Invalid download list');

      const valid = data.every(function (item) {
        const validId = typeof item.dl_id === 'number' || typeof item.dl_id === 'string';
        return item && validId && String(item.dl_id).length > 0 && typeof item.name === 'string' && item.name;
      });
      if (!valid) throw new Error('Invalid download item');

      setMessage(elements.resourceMessage, '');
      if (target && !data.some(item => Number(item.dl_id) === target)) {
        setMessage(elements.resourceMessage, window.homeText('资源不可用或已下架，请重新加载资源列表。'), 'error');
      }
      if (data.length === 0) {
        elements.resourcesEmpty.hidden = false;
        return;
      }

      const fragment = document.createDocumentFragment();
      data.forEach(function (item) {
        fragment.appendChild(createResourceItem(item));
      });
      elements.resourceList.appendChild(fragment);
      elements.resourceList.hidden = false;
      elements.count.textContent = ' (' + data.length + ')';
      updateAllButton();
      const selected = elements.resourceList.querySelector('.vip-target');
      if (selected) {
        selected.focus({ preventScroll: true });
        selected.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    } catch (error) {
      if (version !== sessionVersion || currentStatus !== 'active') return;
      if (error.status === 401) {
        handleSessionExpired();
        return;
      }

      if (error.status === 403) {
        setMessage(elements.resourceMessage, window.homeText('当前账号没有资源读取权限，请刷新页面重新检查会员状态。'), 'error');
      } else if (error.status === 429) {
        setMessage(elements.resourceMessage, window.homeText('请求过于频繁，请稍后再试。'), 'error');
      } else if (error.status === 503) {
        setMessage(elements.resourceMessage, window.homeText('资源服务暂时不可用，请稍后再试。'), 'error');
      } else {
        setMessage(elements.resourceMessage, window.homeText('资源列表加载失败，请检查网络后重试。'), 'error');
      }
      elements.resourcesRetry.hidden = false;
    } finally {
      if (version === sessionVersion) elements.resources.setAttribute('aria-busy', 'false');
    }
  }

  async function startDownload(item, button) {
    if (button.disabled || currentStatus !== 'active') return;
    const version = sessionVersion;
    button.disabled = true;
    setAction(button, 'download', '准备下载…', item.name);
    setMessage(elements.resourceMessage, window.homeText('正在获取下载链接…'));

    try {
      const data = await api(`/api/vip/downloads/${encodeURIComponent(item.dl_id)}/ticket`, {
        method: 'POST',
      });
      if (version !== sessionVersion || currentStatus !== 'active') return;
      if (!data || typeof data.url !== 'string' || !data.url.startsWith('/api/vip/download/file?token=')) {
        throw new Error('Invalid download ticket');
      }

      const link = document.createElement('a');
      link.href = AID + data.url;
      link.hidden = true;
      link.setAttribute('aria-hidden', 'true');
      link.setAttribute('tabindex', '-1');
      document.body.appendChild(link);
      link.click();
      link.remove();
      setMessage(elements.resourceMessage, window.homeText('已开始下载。若浏览器没有响应，请稍后重试。'), 'success');
    } catch (error) {
      if (version !== sessionVersion || currentStatus !== 'active') return;
      if (error.status === 401) {
        handleSessionExpired();
      } else if (error.status === 403) {
        setMessage(elements.pageMessage, window.homeText('下载权限可能已变化，正在重新检查会员状态…'), 'error');
        loadMe();
      } else if (error.status === 404) {
        setMessage(elements.resourceMessage, window.homeText('资源不可用或已下架，请重新加载资源列表。'), 'error');
        elements.resourcesRetry.hidden = false;
      } else if (error.status === 429) {
        setMessage(elements.resourceMessage, window.homeText('操作过于频繁，请稍后再试。'), 'error');
      } else if (error.status === 503) {
        setMessage(elements.resourceMessage, window.homeText('下载服务暂时不可用，请稍后再试。'), 'error');
      } else {
        setMessage(elements.resourceMessage, window.homeText('下载链接获取失败，请检查网络后重试。'), 'error');
      }
    } finally {
      button.disabled = false;
      setAction(button, 'download', '下载', item.name);
    }
  }

  function readLoginRedirect() {
    const url = new URL(window.location.href);
    const result = url.searchParams.get('login');
    if (result === null) return null;

    url.searchParams.delete('login');
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    return result === 'success' || result === 'invalid' ? result : null;
  }

  elements.loginForm.addEventListener('submit', requestLogin);
  elements.logoutButton.addEventListener('click', logout);
  elements.resourcesRetry.addEventListener('click', function () {
    loadDownloads(sessionVersion);
  });

  loginRedirect = readLoginRedirect();
  if (loginRedirect === 'success') {
    setMessage(elements.pageMessage, window.homeText('邮件链接已确认，正在读取会员状态…'), 'success');
  } else if (loginRedirect === 'invalid') {
    setMessage(elements.pageMessage, window.homeText('登录链接无效、已使用或已过期，请重新获取。'), 'error');
  }

  if (!AID) {
    elements.loading.hidden = true;
    elements.app.setAttribute('aria-busy', 'false');
    setMessage(elements.pageMessage, window.homeText('服务地址未配置，暂时无法验证邮箱。'), 'error');
    return;
  }

  loadMe();
});

// ============================================================
// 账户登录模块
//  - 默认账户（首次运行写入 localStorage）：账户名 lili / 密码 123456
//  - 登录状态保存在 sessionStorage（关闭标签页需重新登录）
//  - 支持修改账户名 / 密码 / 退出登录
//  说明：纯前端本地校验，仅用于简单权限隔离，非加密安全方案。
// ============================================================
(function () {
  const KEY = 'lili_auth';
  const SESSION = 'lili_session';
  const DEFAULT = { username: 'lili-home', password: 'xinli@980' };

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; }
  }
  function write(creds) { localStorage.setItem(KEY, JSON.stringify(creds)); }

  const Auth = {
    ensureDefault: function () {
      const c = read();
      if (!c || !c.username) write(DEFAULT);
    },
    getCreds: function () { return read() || DEFAULT; },
    isAuthed: function () { return sessionStorage.getItem(SESSION) === '1'; },
    login: function (username, password) {
      const c = read() || DEFAULT;
      if (username === c.username && password === c.password) {
        sessionStorage.setItem(SESSION, '1');
        return true;
      }
      return false;
    },
    logout: function () { sessionStorage.removeItem(SESSION); },
    changeUsername: function (newName) {
      const c = read() || DEFAULT;
      c.username = newName.trim();
      write(c);
    },
    changePassword: function (oldP, newP) {
      const c = read() || DEFAULT;
      if (c.password !== oldP) return false;
      c.password = newP;
      write(c);
      return true;
    },

    // 登录页（全屏覆盖）。onSuccess 在登录成功后回调
    showLogin: function (onSuccess) {
      const root = document.getElementById('modal-root');
      const app = document.querySelector('.app');
      if (app) app.style.display = 'none';
      root.innerHTML = '';
      const screen = document.createElement('div');
      screen.className = 'login-screen';
      screen.innerHTML =
        '<div class="login-card">' +
          '<div class="login-logo">L</div>' +
          '<h1 class="login-title">Lili 老师工作台</h1>' +
          '<p class="login-sub">欢迎回来，请登录以继续使用</p>' +
          '<form class="login-form" id="login-form">' +
            '<div class="login-field"><label>账户名</label>' +
              '<input class="input login-input" id="login-user" autocomplete="username" placeholder="请输入账户名"></div>' +
            '<div class="login-field"><label>密码</label>' +
              '<input class="input login-input" id="login-pass" type="password" autocomplete="current-password" placeholder="请输入密码"></div>' +
            '<button class="btn btn-primary login-btn" type="submit">登 录</button>' +
            '<div class="login-err" id="login-err"></div>' +
          '</form>' +
        '</div>';
      root.appendChild(screen);
      const errEl = screen.querySelector('#login-err');

      function submit(e) {
        e.preventDefault();
        const u = screen.querySelector('#login-user').value.trim();
        const p = screen.querySelector('#login-pass').value;
        if (Auth.login(u, p)) {
          screen.remove();
          if (app) app.style.display = '';
          if (onSuccess) onSuccess();
        } else {
          errEl.textContent = '账户名或密码不正确';
          errEl.classList.add('show');
        }
      }
      screen.querySelector('#login-form').addEventListener('submit', submit);
      setTimeout(function () { screen.querySelector('#login-user').focus(); }, 50);
    },

    // 账户设置弹窗：修改账户名 / 密码 / 退出登录
    showAccountMenu: function (onSaved) {
      const c = read() || DEFAULT;
      const html = '<div class="form">' +
        '<div class="form-row full"><label>当前账户名</label><input class="input" id="ac-cur" value="' + UI.esc(c.username) + '" disabled></div>' +
        '<div class="form-row full"><label>修改账户名</label><input class="input" id="ac-newuser" placeholder="不修改请留空"></div>' +
        '<div class="form-row"><label>原密码</label><input class="input" id="ac-old" type="password" placeholder="改密码时填写"></div>' +
        '<div class="form-row"><label>新密码</label><input class="input" id="ac-new" type="password" placeholder=""></div>' +
        '<div class="form-row full"><label>确认新密码</label><input class="input" id="ac-conf" type="password" placeholder=""></div>' +
        '</div>';
      const footer = '<button class="btn btn-danger" id="ac-logout">退出登录</button>' +
        '<button class="btn" id="ac-cancel">取消</button>' +
        '<button class="btn btn-primary" id="ac-save">保存修改</button>';
      UI.openModal({
        title: '账户设置', body: html, footer: footer, wide: false,
        onMount: function (ctx) {
          ctx.foot.querySelector('#ac-cancel').addEventListener('click', ctx.close);
          ctx.foot.querySelector('#ac-logout').addEventListener('click', function () {
            Auth.logout(); ctx.close(); location.reload();
          });
          ctx.foot.querySelector('#ac-save').addEventListener('click', function () {
            const newUser = ctx.body.querySelector('#ac-newuser').value.trim();
            const oldP = ctx.body.querySelector('#ac-old').value;
            const newP = ctx.body.querySelector('#ac-new').value;
            const conf = ctx.body.querySelector('#ac-conf').value;
            if (newP) {
              if (newP !== conf) { UI.toast('两次输入的新密码不一致', 'error'); return; }
              if (!oldP) { UI.toast('请输入原密码', 'error'); return; }
              if (!Auth.changePassword(oldP, newP)) { UI.toast('原密码不正确', 'error'); return; }
            }
            if (newUser) Auth.changeUsername(newUser);
            UI.toast('账户信息已更新，下次登录生效', 'success');
            ctx.close();
            if (onSaved) onSaved();
          });
        }
      });
    }
  };

  window.Auth = Auth;
})();

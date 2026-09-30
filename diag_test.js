const fs = require('fs');
const vm = require('vm');

const script = fs.readFileSync('script.js', 'utf8');

function freshTracked() {
  const tracked = {};
  function createEl(id) {
    const isForm = (id === 'loginForm' || id === 'registerForm');
    const el = {
      id,
      addEventListener: function(type, handler) {
        this._handlers = this._handlers || {};
        this._handlers[type] = handler;
      },
      textContent: '',
      className: 'form-status',
      _handlers: {},
    };
    if (isForm) {
      el.identity = { value: '' };
      el.password = { value: '' };
      el.name = { value: '' };
      el.email = { value: '' };
      el.phone = { value: '' };
    }
    return el;
  }
  return {
    doc: {
      getElementById: (id) => {
        if (!tracked[id]) tracked[id] = createEl(id);
        return tracked[id];
      },
      querySelector: () => null,
      addEventListener: () => {},
    },
    tracked,
    win: {
      location: { href: '' },
      setTimeout: () => console.log('    \u23f1 would redirect'),
    },
  };
}

function runLoginTest(label, fields, expectText, expectClass) {
  console.log('=== ' + label + ' ===');
  const { doc, tracked, win } = freshTracked();
  const sandbox = { console, HTMLAnchorElement: class {}, document: doc, window: win };
  vm.createContext(sandbox);
  try { vm.runInContext(script, sandbox); } catch(e) { console.log('  ERROR:', e.message); return; }

  const form = tracked.loginForm;
  if (!form || !form._handlers['submit']) { console.log('  FAIL: no submit handler'); return; }

  form.identity.value = fields.identity || '';
  form.password.value = fields.password || '';
  let pd = false;
  form._handlers['submit']({ preventDefault: () => pd = true, target: form });
  const s = tracked.loginStatus;
  console.log('  preventDefault:', pd);
  console.log('  text:', s.textContent);
  console.log('  class:', s.className);
  console.log('  PASS text:', s.textContent.includes(expectText));
  console.log('  PASS class:', s.className.includes(expectClass));
  console.log('');
}

function runRegisterTest(label, fields, expectText, expectClass) {
  console.log('=== ' + label + ' ===');
  const { doc, tracked, win } = freshTracked();
  const sandbox = { console, HTMLAnchorElement: class {}, document: doc, window: win };
  vm.createContext(sandbox);
  try { vm.runInContext(script, sandbox); } catch(e) { console.log('  ERROR:', e.message); return; }

  const form = tracked.registerForm;
  if (!form || !form._handlers['submit']) { console.log('  FAIL: no submit handler'); return; }

  form.name.value = fields.name || '';
  form.email.value = fields.email || '';
  form.phone.value = fields.phone || '';
  form.password.value = fields.password || '';
  let pd = false;
  form._handlers['submit']({ preventDefault: () => pd = true, target: form });
  const s = tracked.registerStatus;
  console.log('  preventDefault:', pd);
  console.log('  text:', s.textContent);
  console.log('  class:', s.className);
  console.log('  PASS text:', s.textContent.includes(expectText));
  console.log('  PASS class:', s.className.includes(expectClass));
  console.log('');
}

runLoginTest('Login - Empty Fields', {}, 'Please fill in all fields.', 'error');
runLoginTest('Login - Valid Fields', { identity: 'user', password: 'pass' }, 'Login successful', 'success');
runRegisterTest('Register - Empty Fields', {}, 'Please fill in all fields.', 'error');
runRegisterTest('Register - Valid Fields', { name: 'John', email: 'john@test.com', phone: '123', password: 'pass' }, 'Account created', 'success');
runRegisterTest('Register - Invalid Email', { name: 'John', email: 'not-email', phone: '123', password: 'pass' }, 'valid email', 'error');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');

const source = readFileSync(`${__dirname}/../gitlab-deploy-focus/focus.js`, 'utf8');
const classes = () => {
  const values = new Set();
  return {
    add: (name) => values.add(name),
    remove: (name) => values.delete(name),
    contains: (name) => values.has(name),
    toggle: (name, enabled) => enabled ? values.add(name) : values.delete(name),
  };
};
const run = { textContent: ' Run job ', classList: classes() };
const cancel = { textContent: 'Cancel', classList: classes() };
const root = { classList: classes() };
const heading = { textContent: 'deploy_main' };
const location = { pathname: '/group/project/-/jobs/123' };
let buttons = [run, cancel];
let update;
runInNewContext(source, {
  location,
  document: {
    documentElement: root,
    querySelectorAll: (selector) => selector.startsWith('h1') ? [heading]
      : selector === '.gitlab-deploy-run' ? [run, cancel].filter((b) => b.classList.contains('gitlab-deploy-run')) : buttons,
  },
  MutationObserver: class { constructor(callback) { update = callback; } observe() {} },
  requestAnimationFrame: (callback) => callback(),
  window: { addEventListener() {} },
});
assert(root.classList.contains('gitlab-deploy-focus'));
assert(run.classList.contains('gitlab-deploy-run'));
assert(!cancel.classList.contains('gitlab-deploy-run'));
heading.textContent = 'deploy_staging';
update();
assert(!root.classList.contains('gitlab-deploy-focus'));
assert(!run.classList.contains('gitlab-deploy-run'));
heading.textContent = 'deploy_main';
location.pathname = '/group/project/-/pipelines/123';
update();
assert(!root.classList.contains('gitlab-deploy-focus'));
location.pathname = '/group/project/-/jobs/123';
update();
assert(root.classList.contains('gitlab-deploy-focus'));
buttons = [cancel];
update();
assert(!root.classList.contains('gitlab-deploy-focus'));
assert(!run.classList.contains('gitlab-deploy-run'));
console.log('GitLab focus: activation, scope and restoration OK');

const test = require('node:test');
const assert = require('node:assert/strict');
const pkg = require('../package.json');

test('Project identity is correct', () => {
    assert.equal(pkg.name, 'av-industrial-360');
});

test('Project is private', () => {
    assert.equal(pkg.private, true);
});

const project = require('..');

test('Source identity is correct', () => {
    assert.equal(project.name, 'AV Industrial 360');
});

test('Source version matches package version', () => {
    assert.equal(project.version, pkg.version);
});

test('Project object is frozen', () => {
    assert.equal(Object.isFrozen(project), true);
});

'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	getCorpSnapshot: { path: "/rest/dart_company", method: "POST" },
	getCorpDisclosures: { path: "/rest/dart_disclosure", method: "POST" },
	getCorpFinancials: { path: "/rest/dart_financials", method: "POST" },
};

/** 기업 스냅샷 */
function getCorpSnapshot(input, options) {
	return request(OPS.getCorpSnapshot, input, options);
}

/** 공시 이벤트 분석 */
function getCorpDisclosures(input, options) {
	return request(OPS.getCorpDisclosures, input, options);
}

/** 재무 건전성 분석 */
function getCorpFinancials(input, options) {
	return request(OPS.getCorpFinancials, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		getCorpSnapshot: bind(getCorpSnapshot),
		getCorpDisclosures: bind(getCorpDisclosures),
		getCorpFinancials: bind(getCorpFinancials),
	};
}

module.exports = getCorpSnapshot;
module.exports.default = getCorpSnapshot;
Object.assign(module.exports, { getCorpSnapshot, getCorpDisclosures, getCorpFinancials, createClient, ApickError });

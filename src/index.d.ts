export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface GetCorpSnapshotInput {
	/** 기업 고유번호 8자리 */
	corpCode: string;
}
/** 기업 스냅샷 */
export function getCorpSnapshot(input: GetCorpSnapshotInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetCorpDisclosuresInput {
	/** 기업 고유번호 8자리 */
	corpCode?: string;
	/** 조회 시작일(YYYYMMDD) */
	startDate?: string;
	/** 조회 종료일(YYYYMMDD) */
	endDate?: string;
	/** 공시 유형 코드(A 정기·B 주요사항·C 발행·D 지분·E 기타 등) */
	pblntfTy?: string;
	/** 페이지(기본 1) */
	pageNo?: number;
	/** 결과 수(기본 10, 최대 100) */
	numOfRows?: number;
}
/** 공시 이벤트 분석 */
export function getCorpDisclosures(input: GetCorpDisclosuresInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetCorpFinancialsInput {
	/** 기업 고유번호 8자리 */
	corpCode: string;
	/** 사업연도(YYYY, 2015년 이후) */
	bsnsYear: string;
	/** 보고서 구분(11011 사업·11012 반기·11013 1분기·11014 3분기, 기본 사업) */
	reprtCode?: string;
	/** 연결(CFS)/개별(OFS) 구분(기본 CFS) */
	fsDiv?: string;
}
/** 재무 건전성 분석 */
export function getCorpFinancials(input: GetCorpFinancialsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	getCorpSnapshot(input: GetCorpSnapshotInput, options?: ApickOptions): Promise<ApickResponse>;
	getCorpDisclosures(input: GetCorpDisclosuresInput, options?: ApickOptions): Promise<ApickResponse>;
	getCorpFinancials(input: GetCorpFinancialsInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof getCorpSnapshot;
export default main;

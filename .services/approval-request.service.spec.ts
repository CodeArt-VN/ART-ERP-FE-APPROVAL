import { APPROVAL_RequestService } from './approval-request.service';

describe('APPROVAL_RequestService', () => {
	it('filterRequest uses FilterRequest action', async () => {
		const svc = Object.create(APPROVAL_RequestService.prototype) as APPROVAL_RequestService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve([]));
		await svc.filterRequest({ Type: 'Leave' });
		expect(svc.runAction).toHaveBeenCalledWith('POST', 'FilterRequest', { Type: 'Leave' });
	});

	it('postRequest uses PostRequest action', async () => {
		const svc = Object.create(APPROVAL_RequestService.prototype) as APPROVAL_RequestService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve({ Id: 1 }));
		await svc.postRequest({ Id: 0 });
		expect(svc.runAction).toHaveBeenCalledWith('POST', 'PostRequest', { Id: 0 });
	});

	it('createRequest posts to APPROVAL/Request', async () => {
		const svc = Object.create(APPROVAL_RequestService.prototype) as APPROVAL_RequestService;
		svc.commonService = {
			connect: () => ({ toPromise: () => Promise.resolve({ Id: 7 }) }),
		} as any;
		const rs = await svc.createRequest({ Type: 'PaymentProposal' });
		expect(rs).toEqual({ Id: 7 });
	});
});
import { Injectable } from '@angular/core';
import { APPROVAL_RequestProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class APPROVAL_RequestService extends APPROVAL_RequestProvider {
	filterRequest(body: any) {
		return this.runAction('POST', 'FilterRequest', body);
	}

	postRequest(data: any) {
		return this.runAction('POST', 'PostRequest', data);
	}

	cancelRequest(postDTO: any) {
		return this.runAction('POST', 'CancelRequest/', postDTO);
	}

	submitRequest(postDTO: any) {
		return this.runAction('POST', 'SubmitRequest/', postDTO);
	}

	approve(approvals: any) {
		return this.runAction('POST', 'Approve', approvals);
	}

	disapproveRequest(approvals: any) {
		return this.runAction('POST', 'DisapproveRequest/', approvals);
	}

	createRequest(request: any) {
		return this.commonService.connect('POST', 'APPROVAL/Request', request).toPromise();
	}

	postRequestApprover(approver: any) {
		return this.commonService.connect('POST', 'APPROVAL/RequestApprover', approver).toPromise();
	}
}
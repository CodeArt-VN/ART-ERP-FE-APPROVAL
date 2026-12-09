import { Injectable } from '@angular/core';
import { APPROVAL_ApprovalRuleProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class APPROVAL_ApprovalRuleService extends APPROVAL_ApprovalRuleProvider {
	deleteRule(item: any) {
		return this.commonService.delete(item, {
			...this.apiPath,
			delItem: {
				method: 'DELETE',
				url: (id: number) => 'APPROVAL/ApprovalRule/' + id,
			},
		});
	}
}
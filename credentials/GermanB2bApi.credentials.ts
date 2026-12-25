import {
	IAuthenticateGeneric,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class GermanB2bApi implements ICredentialType {
	name = 'germanB2bApi';
	displayName = 'German B2B API (Apify or Flatrate License Key)';
	documentationUrl = 'https://grunertandre.gumroad.com/l/dach-b2b-sheets-enricher';
	properties: INodeProperties[] = [
		{
			displayName: 'DACH B2B License Key (0 € Trial or 29 €/mo Pro Flatrate)',
			name: 'dachLicenseKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: false,
			description:
				'Use Impressum & optional KYB checks without an Apify account! Free 10-credit trial: https://grunertandre.gumroad.com/l/dach-b2b-sheets-trial | Pro flatrate (29 €/mo, 2,000 credits): https://grunertandre.gumroad.com/l/dach-b2b-sheets-enricher. Leave completely empty for 3 free Impressum checks/month.',
		},
		{
			displayName: 'Apify API Token',
			name: 'apiToken',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: false,
			description:
				'Optional personal Apify API token (starts with apify_api_...) to run all 6 actors directly. Get free $5/month credits at https://console.apify.com/account/integrations — public tasks: https://apify.com/agrunert',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiToken}}',
			},
		},
	};
}

import { QuartzComponent } from '@quartz-community/types';

declare const _default: () => QuartzComponent;

interface ContributorProfile {
    displayName: string;
    avatar: string;
    catchphrase: string;
}
declare const contributors: Record<string, ContributorProfile>;

export { _default as Contributors, contributors };

import { Config } from 'ziggy-js';

declare global {
    function route(name?: string, params?: RouteParamsWithQueryOverload, absolute?: boolean): string;
    
    const Ziggy: Config;
}

// Add lucide-react icon types
declare module 'lucide-react' {
    export const Droplets: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    export const QrCode: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    export const CheckCircle: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    export const Users: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    export const History: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    export const Download: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    export const Plus: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    export const Edit: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    export const Trash2: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    export const Eye: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    export const ArrowLeft: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    export const ClipboardList: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    export const TrendingUp: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    export const Clock: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    export const X: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    export const Filter: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export {};
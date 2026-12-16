import { useEffect } from 'react';

export default function BootstrapScript() {
    useEffect(() => {
        import('bootstrap');
    }, []);

    return null;
}

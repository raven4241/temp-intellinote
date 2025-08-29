import { useState, useEffect, useRef, use } from 'react';
import toast from 'react-hot-toast';

const API_HEALTH_CHECK_URL = 'https://intellinote.atharvadeore.me/api/ping';

const useBackendStatus = () => {
    const [BackendConnected, setBackendConnected] = useState(false);
    const toastId = useRef(null);

    useEffect(() => {
        let intervalId;
        let ignore = false;
        if (BackendConnected){
            return;
        }
        const checkBackend = async () => {
            try {
                const resp = await fetch(API_HEALTH_CHECK_URL);
                if (ignore) return;
                if (!resp.ok){
                    throw new Error('Server is not reachable');
                }
                setBackendConnected(true);
                toast.success('Connected', { id: toastId.current });
                clearInterval(intervalId); 
                toastId.current = null;
                if (resp.ok) {
                    toast.dismiss(toastId.current);
                }
            } catch (error) {
                if (ignore) return;
                if (!toastId.current) {
                    toastId.current = toast.loading('Connecting...', { id: toastId.current, duration: Infinity });
                } 
            }
        }

        checkBackend(); // Initial check
        intervalId = setInterval(checkBackend, 5000); // Check every 5 seconds

        return () => {
            ignore = true;
            clearInterval(intervalId); 
            if (toastId.current) {
                toast.dismiss(toastId.current); 
            }
        };

    }, [BackendConnected]);

    return BackendConnected;
}

export default useBackendStatus;
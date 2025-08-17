import { ref, onUnmounted } from "vue";
import { io } from "socket.io-client";

export function useSocket() {
    const URL = import.meta.env.VITE_URL;
    const socket = io(URL);
    const isConnected = ref(false);

    socket.on("connect", () => {
        isConnected.value = true;
        console.log("Connected to socket server:", socket.id);
    });

    socket.on("disconnect", () => {
        isConnected.value = false;
        console.log("Disconnected from socket server");
    });

    const emit = (event, data) => {
        socket.emit(event, data);
    };

    const on = (event, callback) => {
        socket.on(event, callback);
    };

    onUnmounted(() => {
        socket.disconnect();
    });

    return {
        socket,
        isConnected,
        emit,
        on,
        off,
    };
}

import { io } from "socket.io-client";
import { check_NEXT_PUBLIC_API_URL } from "@/lib/utils";

export const socket = io(check_NEXT_PUBLIC_API_URL());

import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";
import {io} from "socket.io-client";

const BASE_URL=import.meta.env.MODE=="development"?"http://localhost:5001":"/";

export const useAuthStore = create((set,get) => ({//all states
  authUser: null,
  isSigningUp: false,
  isLoggingIn: false,
  isUpdatingProfile: false,//loading state
  isCheckingAuth: true,
  onlineUsers:[],
  socket:null,

  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");

      set({
        authUser: res.data,
        isCheckingAuth: false,
      });
      get().connectSocket()//after refreshing
    } catch (error) {
      console.log("Error in checkAuth", error);

      set({
        authUser: null,
        isCheckingAuth: false,
      });
    }
  },

  signup: async (data) => {
    set({ isSigningUp: true });

    try {
      const res = await axiosInstance.post("/auth/signup", data);

      toast.success("Account created successfully");
      get().connectSocket()

      set({ authUser: res.data });
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      set({ isSigningUp: false });
    }
  },


 login: async (data) => {
  set({ isLoggingIn: true });

  try {//right after logging in, we want to connect to socket.io
    const res = await axiosInstance.post("/auth/login", data);

    set({ authUser: res.data });

    toast.success("Logged in successfully");
    get().connectSocket()//callback function
  } catch (error) {
    toast.error(error.response?.data?.message || "Login failed");
    console.log(error);
  } finally {
    set({ isLoggingIn: false });
  }
},


  logout: async () => {
    try {
      await axiosInstance.post("/auth/logout");

      set({ authUser: null });

      toast.success("Logged out successfully");
      get().disconnectSocket();
    } catch (error) {
      toast.error(error.response.data.message);
    }
  },

  updateProfile:async(data)=>{
    set({isUpdatingProfile:true});
    try{
        const res = await axiosInstance.put("/auth/update-profile", data);
      set({ authUser: res.data });
      toast.success("Profile updated successfully");


    }catch(error){
       console.log("Update profile error:", error);
  console.log("Response:", error.response);
  console.log("Data:", error.response?.data);

  toast.error(error.response?.data?.message || error.message);

    }finally{
      set({isUpdatingProfile:false});
    }

  },

  connectSocket: () => {
    const { authUser } = get();
    if (!authUser || get().socket?.connected) return;

    const socket = io(BASE_URL, {//to get user id
      query: {
        userId: authUser._id,
      },
    });
    socket.connect();

    set({ socket: socket });//keep the 

    socket.on("getOnlineUsers", (userIds) => {
      set({ onlineUsers: userIds });//update state
    });
  },
  disconnectSocket: () => {
    if (get().socket?.connected) get().socket.disconnect();
  },
}));



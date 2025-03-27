<template>
    <div class="w-full h-screen relative _bg_main overflow-y-auto">
      <div v-if="url"  style="" class="__iframe">
        <iframe  :src="url"   seamless="seamless"  frameborder="0" 
        style="overflow:hidden;height:100%;width:100%" height="100%" width="100%"></iframe>
    </div>
    </div>
  </template>
  
  
  
  
  <script setup>
  import { ref,computed,onMounted } from "vue";
  import { useRouter, useRoute } from "vue-router";
  import { useStore } from "vuex";
  import { showToast, showLoadingToast, closeToast } from "vant";
  import homeApi from "@/network/home.js";
  import globaljs from "@/utils/global";
  import userApi from "@/network/user.js";
  
  const router = useRouter();
  const route = useRoute()
  const store = useStore();
  const url = ref('')
  const closeEvent = () => {
  upload_dialog.value = false
  }
  

  
  const openDialog = () => {
    upload_dialog.value = true
  }
  
  onMounted(() => {
    showLoadingToast({
    message: "加载中...",
    forbidClick: true,
    loadingType: "spinner",
    duration:2500
  });
      if(route.query?.url){
        url.value = route.query?.url
    }
  });
  
  
  
  
  </script>
  
  
  <style scoped >
          .__iframe {
          height: calc(100%);
          width: 100%;
          position: relative;
          background: inherit;
        }
  
  #payqrPage :deep() .van-nav-bar__title {
  color:#fff !important
  }
  #payqrPage :deep() .van-nav-bar .van-icon {
  color:#fff !important
  
  }
  ._bg_main{
  background-image: url(@/assets/auth/background.png);
  background-repeat: no-repeat;
  background-size: 100% 100%;
  width: 100%;
  height: 100vh;
  }
  </style>
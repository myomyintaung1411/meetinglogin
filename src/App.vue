<script setup>
import { ref, computed, watch, onMounted, toRefs, reactive } from "vue";
import NoInterNet from "@/components/NoInternet.vue";
import { useNetwork  } from "@vueuse/core";

// const {
//   isSupported,
//   orientation,
//   angle,
//   lockOrientation,
//   unlockOrientation,
// } = useScreenOrientation()

// lockOrientation('portrait-primary')
const is_wechat = ref(false)
const is_qq = ref(false); // New ref to check for QQ Browser

const loading = ref(true)
// Get the network information and status
const network = reactive(useNetwork());
const { isOnline, onlineAt } = toRefs(network);

    setTimeout(() => {
      loading.value = false
    }, 1000)

    
    // function isWeChat() {
    // const ua = window.navigator.userAgent.toLowerCase();
    // const reg = /(micromessenger|wechatdevtools|WindowsWechat|其他可能的标识)/i;

    //     is_wechat.value = reg.test(ua);
    //     //store.commit('app/IS_WECHAT', is_wechat.value);
    //     console.log(is_wechat.value,"ggggggggggggg")
    // }

    function checkBrowser() {
  const ua = window.navigator.userAgent.toLowerCase();

  // Detect WeChat
  const wechatReg = /(micromessenger|wechatdevtools|WindowsWechat|其他可能的标识)/i;
  is_wechat.value = wechatReg.test(ua);

  // Detect QQ Browser
  const qqReg = /(mqqbrowser|qq\/)/i;
  is_qq.value = qqReg.test(ua);

  console.log("WeChat:", is_wechat.value);
  console.log("QQ Browser:", is_qq.value);
}


    onMounted(()=>{
      checkBrowser()
            //getConfig();
    })

</script>


<template>
  <div  class="w-full h-full relative sm:hidden sm:mx-auto  ">
    <div v-if="is_wechat || is_qq" class="absolute w-screen h-screen bg-black bg-opacity-50 z-50">
        <div class="flex items-center justify-end text-white">
            <div class="flex flex-col justify-end items-end py-1  px-3 text-right">
            <img src="@/assets/arrow.svg" alt="arrow" class="w-12">
            <!-- <p>Click Above</p> -->
            <p class="text-xl">点击右上角</p>
            <p class="text-xl">选择在浏览器打开</p>
            </div>
        </div>
        </div>
  <div v-if="isOnline">
    <!-- <div v-if="loading" class="w-full h-screen flex flex-col justify-center items-center bg-[#941010]">
      <div class="loader">
        <div class="face">
            <div class="circle"></div>
        </div>
        <div class="face">
            <div class="circle"></div>
        </div>
    </div>
    </div>
    <main v-else>
      <router-view />
    </main> -->
    <main >
      <router-view />
    </main>
    </div>
    <div v-else >
      <NoInterNet></NoInterNet>
    </div>
  </div>
</template>


<style>
:root {
  --van-field-label-color	: #000;
  --van-field-input-text-color	: #000;
  --van-field-placeholder-text-color	: #941010;
}
html {
  scroll-behavior: smooth;
}

*:focus {
  outline: none !important;
}

* {
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}


body {
  padding: 0;
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  font-family: "Open Sans", sans-serif;
  background-color: transparent;
  /* background: #f5f5f5; */
/* background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 800 800'%3E%3Cg fill='none' stroke='%23FFFFFF' stroke-width='1'%3E%3Cpath d='M769 229L1037 260.9M927 880L731 737 520 660 309 538 40 599 295 764 126.5 879.5 40 599-197 493 102 382-31 229 126.5 79.5-69-63'/%3E%3Cpath d='M-31 229L237 261 390 382 603 493 308.5 537.5 101.5 381.5M370 905L295 764'/%3E%3Cpath d='M520 660L578 842 731 737 840 599 603 493 520 660 295 764 309 538 390 382 539 269 769 229 577.5 41.5 370 105 295 -36 126.5 79.5 237 261 102 382 40 599 -69 737 127 880'/%3E%3Cpath d='M520-140L578.5 42.5 731-63M603 493L539 269 237 261 370 105M902 382L539 269M390 382L102 382'/%3E%3Cpath d='M-222 42L126.5 79.5 370 105 539 269 577.5 41.5 927 80 769 229 902 382 603 493 731 737M295-36L577.5 41.5M578 842L295 764M40-201L127 80M102 382L-261 269'/%3E%3C/g%3E%3Cg fill='%23E53123'%3E%3Ccircle cx='769' cy='229' r='5'/%3E%3Ccircle cx='539' cy='269' r='5'/%3E%3Ccircle cx='603' cy='493' r='5'/%3E%3Ccircle cx='731' cy='737' r='5'/%3E%3Ccircle cx='520' cy='660' r='5'/%3E%3Ccircle cx='309' cy='538' r='5'/%3E%3Ccircle cx='295' cy='764' r='5'/%3E%3Ccircle cx='40' cy='599' r='5'/%3E%3Ccircle cx='102' cy='382' r='5'/%3E%3Ccircle cx='127' cy='80' r='5'/%3E%3Ccircle cx='370' cy='105' r='5'/%3E%3Ccircle cx='578' cy='42' r='5'/%3E%3Ccircle cx='237' cy='261' r='5'/%3E%3Ccircle cx='390' cy='382' r='5'/%3E%3C/g%3E%3C/svg%3E");  min-height: 100vh; */
  width: 100%;
  color: #000;
  font-family: PingFang SC, Hiragino Sans GB, Helvetica Neue, Microsoft Yahei, sans-serif, arial;
  user-select: none;
  background-color: #f8f8f8;
}

@media (min-width: 640px) {
  body {
    background: none;
     position: relative;
  left: 50%;
  transform: translateX(-50%);

  }
}

._navbarBg{
  background: #c49264;
}
.yellow_text{
  color: #c49264;
}
.green_text{
  color:#10d4dc;
}
.g_background{
  color: #10d4dc;
}

.white_linear{
  background: rgb(255,255,255);
background: linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(248,248,248,1) 35%, rgba(239,239,239,1) 100%);
}

.bounce-enter-active {
  transition: all 0.3s ease-out;
}

.bounce-leave-active {
  transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}

.bounce-enter-from,
.bounce-leave-to {
  transform: translateY(20px);
  opacity: 0;
}
.fade-enter-active {
  transition: all 0.5s ease-out;
}

.fade-leave-active {
  transition: all 0.8s cubic-bezier(1, 0.5, 0.8, 1);
}

.fade-enter-from,
.fade-leave-to {
  transform: translateY(60px);
  opacity: 0;
}

.loader {
  width: 6em;
  height: 6em;
  font-size: 10px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.loader .face {
  position: absolute;
  border-radius: 50%;
  border-style: solid;
  animation: animate023845 3s linear infinite;
}

.loader .face:nth-child(1) {
  width: 100%;
  height: 100%;
  color: gold;
  border-color: currentColor transparent transparent currentColor;
  border-width: 0.2em 0.2em 0em 0em;
  --deg: -45deg;
  animation-direction: normal;
}

.loader .face:nth-child(2) {
  width: 70%;
  height: 70%;
  color: lime;
  border-color: currentColor currentColor transparent transparent;
  border-width: 0.2em 0em 0em 0.2em;
  --deg: -135deg;
  animation-direction: reverse;
}

.loader .face .circle {
  position: absolute;
  width: 50%;
  height: 0.1em;
  top: 50%;
  left: 50%;
  background-color: transparent;
  transform: rotate(var(--deg));
  transform-origin: left;
}

.loader .face .circle::before {
  position: absolute;
  top: -0.5em;
  right: -0.5em;
  content: '';
  width: 1em;
  height: 1em;
  background-color: currentColor;
  border-radius: 50%;
  box-shadow: 0 0 2em,
                0 0 4em,
                0 0 6em,
                0 0 8em,
                0 0 10em,
                0 0 0 0.5em rgba(255, 255, 0, 0.1);
}

@keyframes animate023845 {
  to {
    transform: rotate(1turn);
  }
}

.slide-enter {
  top: 10px;
  opacity: 0.5;
}

.slide-enter-active, .slide-leave-active {
  /* transition: all  .15s; */
  transition: all 0.15s ease-in-out; 
}

.slide-enter-to {
  top: 0px;
  opacity: 1;
}

.slide-leave {
  top: 0px;
  opacity: 1;
}

.slide-leave-to {
  top: -30px;
  opacity: 0;
  transform: blur(8px);
}
</style>
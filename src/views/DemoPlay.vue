<template>
    <div class="w-full h-full relative metting_bg ">
        <div
            class="h-12 w-full relative tracking-wider text-center flex items-center justify-center text-black"
            >
            <div @click="goBack" class="absolute left-4">
                <van-icon name="arrow-left" size="23" />
            </div>
            <span class="text-lg font-bold">场外观看</span>
            <!-- <span
              class="text-md absolute right-4 text-gray"
              style="background-color: rgb(226, 73, 57); border: none; color: rgb(255, 255, 255); letter-spacing: 1px; padding: 0px 10px; border-radius: 4px; display: block;"
              @click="joinLive"
              >
            加入直播
            </span> -->
            </div>
        <div class="w-full relative text-white __iframe">

          <div style="" class="relative h-full w-full">
            <iframe ref="iframeRef"
            :src="url"
            scrolling="no"
            seamless="seamless"
            frameborder="0"
            style="overflow: hidden; height: 100%; width: 100%; margin: 0; padding: 0;"
            height="100%"
            width="100%"  allow="microphone;camera"
            >
            </iframe>
        </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted ,reactive} from "vue";
import { showToast, showLoadingToast, closeToast,showImagePreview } from "vant";
import { useRouter, useRoute } from "vue-router";
import { useStore } from "vuex";

const store = useStore();
const router = useRouter();
const route = useRoute();
const url = ref('')
const iframeRef = ref('')
const loading = ref(true);

const meetingUrl = computed(()=> store.getters["app/METTING_URL"])
const noticeData = computed(()=> store.getters["app/NoticeData"])
const userInfo = computed(()=> store.getters["app/ProfileInfoData"])


const goBack = () => {
  router.push("/login");
};

function joinLive() {
  // url.value = "https://metting.aiminzhonghua.net/?meetingKey=vINRS5I34fwQUyhxJthFDA==&account=25910&token=PCFRFWMSL5MYV4TEFMEFK1U1"
  url.value = noticeData.value?.live_address + '&account=' + userInfo.value?.userUuid + '&token=' + userInfo.value?.userToken;
  console.log("live address ",url.value)
}



onMounted(() => {
    // Show loading indicator
    if(loading.value){
      showLoadingToast({
        message: "加载中...",
        forbidClick: true,
        loadingType: "spinner",
    });
    }

      if (route?.query !== undefined && route.query?.url !== undefined) {
       url.value = route.query?.url;
      // url.value = 'https://met.bxmsa.cn/livemet.html?meetingKey=v30zp5Nh4YD-84hPvg5d3Q==&account=25910&token=PCFRFWMSL5MYV4TEFMEFK1U1' // route.query?.url;
     }

    // Listen for iframe load event
    iframeRef.value?.addEventListener('load', () => {
        loading.value = false;
        closeToast(); // Close the loading toast once loaded
    });
});
</script>


<style scoped>

.metting_bg{

  width: 100%;
  height: 100vh;
}

.__iframe {
  height: calc(100vh - 50px);
  width: 100%;
  position: relative;
  overflow-y: auto;
  /* background: inherit; */
}
</style>
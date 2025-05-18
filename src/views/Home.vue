<template>
    <div class="w-full h-screen relative">
        <div class="py-3 px-3  flex items-center space-y-12 h-full flex-col justify-center ">
            <!-- <van-button @click="metting" :icon="meetingpng"  block color="#4285F4"  style="   font-weight: bold;  font-size: 18px;  height: 80px;
                ">加入会议室</van-button>
            <van-button @click="joinLive" :icon="livepng"  block color="#E24939"  style="   font-weight: bold;  font-size: 18px;  height: 80px;
                ">加入直播间</van-button> -->
            <div @click="metting" class="h-20 w-full bg-[#4285F4] rounded shadow space-x-5 flex items-center justify-center font-bold text-xl text-white">
                 <img :src="meetingpng" alt="image" class="w-10 h-10">
                <p>加入会议室</p>
            </div>
            <div @click="joinLive" class="h-20 w-full bg-[#E24939] rounded shadow space-x-5 flex items-center justify-center font-bold text-xl text-white">
                 <img :src="livepng" alt="image" class="w-10 h-10">
                <p>加入直播间</p>
            </div>
           
        </div>
        <div @click="logout" class="absolute bottom-5 text-center w-full text-[#4285F4] text-base font-bold">退出登录</div>
    </div>
    <van-dialog
    className="customBackround"
    v-model:show="logoutModel"
    confirm-button-text="确认"
    cancel-button-text="取消"
    :cancelButtonColor="'#252a3e'"
    :confirm-button-color="'#E24939'"
    show-cancel-button
    @confirm="confirmLogout"
    @cancel="logoutModel = false"
  >
    <template #title>
      <div>
        提示
      </div>
    </template>
    <p class="text-center py-2 text-black">是否确认退出？</p>
  </van-dialog>
</template>

<script setup>
import { ref, computed,onMounted } from "vue";
import { useStore } from "vuex";
import { showToast, showLoadingToast, closeToast } from "vant";
import { useRouter, useRoute } from "vue-router";
import globaljs from "@/utils/global";
import livepng from '@/assets/live.svg'
import meetingpng from '@/assets/bhjmeeting.svg'
const router = useRouter();
const route = useRoute();
const store = useStore();
const linksData = computed(()=> store.getters["app/LinkData"])
const loginInfo = computed(()=> store.getters["app/LoginData"])
const roomLink = computed(() => store.getters["app/RoomLink"]);
const liveLink = computed(() => store.getters["app/LiveLink"]);
const logoutModel = ref(false)
const joinLive = () => {
    //here i need to link for live
    let realname = loginInfo.value?.info?.userUuid
    let url = liveLink.value + '&account=' + loginInfo.value?.info?.userUuid + '&token=' + loginInfo.value?.info?.userToken + '&realname=' + realname

    // router.push({path:'/livemetting',query:{url:url}})
        window.open(url,"_blank","noopener")

}
const metting = () => {
    let realname = loginInfo.value?.info?.nickname
    let url = roomLink.value + '&account=' + loginInfo.value?.info?.userUuid + '&token=' + loginInfo.value?.info?.userToken + '&realname=' + realname

   // router.push({path:'/metting',query:{url:url}})
    window.open(url,"_blank","noopener")
}

const logout = () => {
    logoutModel.value = true
}

const confirmLogout = () => {
   window.localStorage.clear();
    // Remove specific keys from localStorage
  setTimeout(() => {
    window.location.reload();
    router.push("/login");
  }, 500);
}

onMounted(()=>{
 globaljs.getLinks()
})

</script>
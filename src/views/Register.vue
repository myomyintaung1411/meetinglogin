<template>
  <div class="relative min-h-screen min-w-full w-full overflow-y-auto    h-screen  items-center max-w-md sm:mx-auto   login__   ">
    <img
       src="@/assets/reg.jpg"
      alt=""
      class="w-full h-full object-fill absolute"
    />

   <section class="px-3 py-5 z-10 flex flex-col items-center justify-center  fixed top-0 left-0 right-0 bottom-0">
    <!-- <div class="flex items-center justify-center text-white tracking-wider space-x-3 text-base px-10  absolute top-20 w-full">
       <img src="@/assets/auth/logo.png" alt="logo" class="w-24">
    </div> -->
    <!-- <div class="flex flex-col   items-end py-2">
     <div @click="goChat" class="flex flex-col items-center justify-center">
      <img src="@/assets/auth/service.png" alt="service" class="w-10">
      <span class="text-white text-sm tracking-wider">联系客服</span>
     </div>
    </div>
    <div class="flex items-center justify-center py-2">
      <img src="@/assets/auth/logo.png" alt="service" class="w-24 ">
    </div> -->

   <section class="   z-20  w-full bg-white shadow rounded-xl px-8 pb-16 max-w-md mx-auto">
    <p class="text-black text-center font-bold text-xl py-10">注册会议账号</p>
    <form @click.prevent class="   relative text-[#999999]  w-full ">
     
      <div class=" px-4 rounded-md h-12 w-full formDiv  relative  bg-white bg-opacity-80 border border-[#999999] ">
      <div  class="border-none w-full h-full text-sm flex justify-center items-center  "  >
        <div class="flex items-center space-x-1">
          <van-icon name="user-o" class="text-[#000000]" size="16" />
                <span> ：</span>
         </div>
              <input
              v-model.trim="name" @input="onNameInput"
                  autocomplete="off"
                  placeholder="请输入账号"
                  class="input-name  bg-transparent outline-0 px-3 border-none text-[#333] outline-none focus:outline-none focus:border-none w-full h-full placeholder:text-[#999999] placeholder:font-medium placeholder:tracking-wide"
                  
                  type="text" 
                />

              </div>
      </div>
      <div class="pt-5"></div>
      <div class=" px-4 rounded-md h-12 w-full  relative  bg-white bg-opacity-80 border border-[#999999] ">
      <div  class="border-none w-full h-full text-sm flex justify-center items-center  "  >
        <div class="flex items-center space-x-1">
          <van-icon name="user-o" class="text-[#000000]" size="16" />
                <span> ：</span>
         </div>
              <input
              v-model.trim="nickname" 
                  autocomplete="off"
                  placeholder="请输入昵称"
                  class="input-name  bg-transparent outline-0 px-3 border-none text-[#333] outline-none focus:outline-none focus:border-none w-full h-full placeholder:text-[#999999] placeholder:font-medium placeholder:tracking-wide"
                 
                  type="text"
                />

              </div>
      </div>
       <div class="pt-5"></div>
      <div class=" px-4 rounded-md h-12 w-full  relative  bg-white bg-opacity-80 border border-[#999999] ">
        <div  class="border-none w-full h-full text-sm flex justify-center items-center relative "  >

        <div class="flex items-center space-x-2">
                <img src="@/assets/auth/lock.png" alt="person" class="w-4 h-4">
                <span> ：</span>
         </div>
              <input
              v-model.trim="password"
                  autocomplete="off"
                  placeholder="请输入密码"
                  class="input-name  bg-transparent outline-0 px-3 border-none text-[#333] outline-none focus:outline-none focus:border-none w-full h-full placeholder:text-[#999999] placeholder:font-medium placeholder:tracking-wide"
                  min="6"
                  max="17"
                  maxlength="17"
                  :type="passwordField"
                />
                <div
                class="absolute right-0  flex items-center justify-center"
              >
                <van-icon
                  @click="showVisibile"
                  v-if="passwordField !== 'password'"
                  name="eye-o"
                  size="20"
                  color="#592b0c"
                />
                <van-icon
                  v-else
                  @click="showVisibile"
                  name="closed-eye"
                  size="20"
                  color="#592b0c"
                />
              </div>
              </div>
      </div>

      <div class="pt-5"></div>
       <div class=" px-4 rounded-md h-12 w-full  relative  bg-white bg-opacity-80 border border-[#999999] ">
        <div  class="border-none w-full h-full text-sm flex justify-center items-center relative "  >

        <div class="flex items-center space-x-2">
                <img src="@/assets/auth/lock.png" alt="person" class="w-4 h-4">
                <span> ：</span>
         </div>
              <input
              v-model.trim="confirmpass"
                  autocomplete="off"
                  placeholder="请输入确认密码"
                  class="input-name text-[#333]  bg-transparent px-3 border-none outline-none focus:outline-none focus:border-none w-full h-full placeholder:text-[#999999] placeholder:font-medium placeholder:tracking-wide"
                  min="6"
                  max="17"
                  maxlength="17"
                  :type="conpasswordField"
                />
                <div
                class="absolute right-0  flex items-center justify-center"
              >
                <van-icon
                  @click="conshowVisibile"
                  v-if="conpasswordField !== 'password'"
                  name="eye-o"
                  size="20"
                  color="#592b0c"
                />
                <van-icon
                  v-else
                  @click="conshowVisibile"
                  name="closed-eye"
                  size="20"
                  color="#592b0c"
                />
              </div>
              </div>
      </div>
<!-- 
       <div class="pt-5"></div>
      <div class=" px-4 rounded-md h-12 w-full  relative  bg-white bg-opacity-80 border border-[#999999] ">
      <div  class="border-none w-full h-full text-sm flex justify-center items-center  "  >
        <div class="flex items-center space-x-1">
          <van-icon name="name-o" class="text-[#000000]" size="16" />
                <span> ：</span>
         </div>
              <input
              v-model.trim="name"
                  autocomplete="off"
                  placeholder="请输入手机号码"
                  class="input-name  bg-transparent outline-0 px-3 border-none text-[#333] outline-none focus:outline-none focus:border-none w-full h-full placeholder:text-[#999999] placeholder:font-medium placeholder:tracking-wide"
                  maxlength="11" minlength="11"
                  type="tel"
                />

              </div>
      </div> -->


      <div  class="flex justify-between items-center pt-4 text-[#000] font-bold tracking-wider text-sm cursor-pointer"  >
          <div class="flex items-center">
            <span>已有账号？</span>
            <span @click="goSection(1)" class="text-[#4285F4] text-sm"
              >登录</span
            >
          </div>
          <div @click="goDemo" class="text-[#4285F4] text-sm">
            场外观看
          </div>
        </div>
      <div class="pt-6">
              <van-button @click="onSubmit" :loading="loading" :disabled="loading" block color="#4285F4"  style="   font-weight: bold;  font-size: 18px;  height: 48px;
                ">注册</van-button>

      </div>

     </form>
   </section>
  </section> 
  </div>
</template>



<script setup>
import { ref, computed,onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { showToast, showLoadingToast, closeToast } from "vant";
import authApi from "@/network/auth.js";
import md5 from "js-md5";
import { useStore } from "vuex";
import globaljs from "@/utils/global";

const router = useRouter();
const route = useRoute();
const store = useStore();
const invite_code = ref("");//  35854
const username = ref("");//mma123
const nickname = ref("");//mma123
const name = ref("");//13222222222
const password = ref("");//123AAA
const confirmpass = ref("");
const passwordField = ref("password");
const conpasswordField = ref("password");
const loading = ref(false)
const isInApp = ref(false)
const noticeData = computed(()=> store.getters["app/NoticeData"])
const is_wechat = ref(false)

const downLoadApp = computed(() => {
  return noticeData.value?.download_url?.split(',') || [];
});

const goChat = () => {
  router.push({ name: 'Chat', query: { url: noticeData.value?.customer_url  } })

}

const goDemo = () => {
  router.push({ name: 'DemoPlay', query: { url: Global.demoUrl  } })

}

const showVisibile = () => {
  passwordField.value =
    passwordField.value === "password" ? "text" : "password";
};
const conshowVisibile = () => {
  conpasswordField.value =
    conpasswordField.value === "password" ? "text" : "password";
};

// Function to filter non-numeric input
const validateNumberInput = (event) => {
  event.target.value = event.target?.value?.replace(/\D/g, ''); // Removes all non-numeric characters
  username.value = event?.target?.value;
};


const goSection = (number) => {
  switch (number) {
    case 1:
      router.push("/login");
      break;
    default:
      break;
  }
};


const goDown = () => {
  router.push({ name: 'AppDown', query: { url: Global?.appDownLoad  } })
}

// const onNameInput = (e) => {
//   // Remove any non-ASCII character
//   name.value = e.target.value.replace(/[^\x00-\x7F]/g, '');
//    return showToast("账号仅支持 英文和数字");
// };

let nameToastShown = false;

const onNameInput = (e) => {
  const original = e.target.value;
  const filtered = original.replace(/[^\x00-\x7F]/g, '');

  if (original !== filtered) {
    if (!nameToastShown) {
      showToast("账号仅支持英文和数字");
      nameToastShown = true;

      // Reset the flag after a short delay to prevent toast spamming
      setTimeout(() => {
        nameToastShown = false;
      }, 1500); // 1.5 seconds or adjust as needed
    }
  }

  name.value = filtered;
};



const onSubmit = () => {
 // return showToast('已停止注册服务')
  if (
    //  username.value == "" ||
     name.value == "" ||
     password.value == "" ||
     confirmpass.value == ""
  )
    return showToast("请输入完整的信息");
    if (!/^[\x00-\x7F]*$/.test(name.value)) {
        return showToast("账号仅支持 英文和数字");
      }
  if (password.value.length < 6) return showToast("密码必须至少有6个字符长");
  if (password.value !== confirmpass.value)  return showToast("两次输入密码不一致");
  //  if (username.value == password.value)   return showToast("账号和密码不能相同");


  let data = {
    name: name.value, // username.value,
    nickname: nickname.value,
    password: (password.value),
    
  };

  console.log(data,"ddddddddd")

  showLoadingToast({
    message: "加载中...",
    forbidClick: true,
    loadingType: 'spinner',

  });
  loading.value = true
  authApi
    .Register(data)
    .then((res) => {
      loading.value = false
      showToast({message:res?.data?.msg,duration:2000});
      if (res?.data?.code == 0) {
      // router.push({ name: 'AppDown', query: { url: Global?.appDownLoad  } })

      router.push({ name: 'Login', query: { username: name.value  } })
      }
      console.log(res, "register res");
    })
    .catch((err) => {
      loading.value = false
      closeToast();
      console.log(err, "error");
    });
};

const scrollToInput = (event) => {
  const element = event?.target;
  setTimeout(() => {
    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 300); // Adjust the delay to ensure keyboard animation finishes
};
const Global = xxy; // call unknow.js object as global

onMounted(()=> {

  const inputs = document?.querySelectorAll('input');
  inputs?.forEach((input) => {
    input.addEventListener('focus', scrollToInput);
  });
  if (route?.query !== undefined && route.query?.shareCode !== undefined) {
   invite_code.value = route?.query?.shareCode;
 } 
})
</script>

<style scoped>
/* .bg_image{
  background-image: url(@/assets/auth/background.png);
  background-repeat: no-repeat;
  position: relative;
  background-size: 100% 100%;
} */
.register_video {
  position: fixed;
  right: 0;
  bottom: 0;
  min-width: 100%;
  min-height: 100%;
  width: auto;
  height: auto;
  z-index: 0;

}

video {
  height: 100vh;
  width: 100%;
  object-fit:cover;
  aspect-ratio: 16 / 9;
  position: absolute;
}
/* .formDiv:focus-within {
    border:2px solid white;
    outline: 0;
} */


</style>
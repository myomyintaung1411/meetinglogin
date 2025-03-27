<template>
  <div
    id="main"
    class="w-full h-full sm:max-w-md sm:mx-auto sm:flex sm:justify-center sm:items-center"
  >
      <router-view></router-view>
  </div>
</template>

<script setup>

</script>

<style scoped>
/* #main :deep() .van-tabbar {
    background-color: #2A2F4F;
}
.van-tabbar-item--active{
background-color: transparent;
} */

#main :deep() .van-tabbar {
  /* background: rgba(254, 0, 0, 255); */
  background: #03152640;
  line-height: 0;
  border-top:1px solid #083335
}
.van-tabbar-item--active {
  background-color: transparent;
}


</style>
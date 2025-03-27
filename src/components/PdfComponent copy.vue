<script setup>
import * as pdfjsDist from "pdfjs-dist";
import * as pdfWorkerMin from "pdfjs-dist/build/pdf.worker.min?url";
import { onMounted, ref } from "vue";

console.log(pdfjsDist, pdfWorkerMin.default);

const props = defineProps({
  src: {
    type:String,
    default:''
    // type: Object,
    // required: true,
    // default: new URL("/人力资源管理服务外包协议2.0.pdf", import.meta.url),
  },
  currentPage: { type: Number, default: 0 },
});

const emit = defineEmits(["loaded"]);
let pdfDoc = ref(null);

onMounted(() => {
  pdfjsDist.GlobalWorkerOptions.workerSrc = pdfWorkerMin.default;
  pdfjsDist.getDocument(props.src).promise.then((pdf) => {
    pdfDoc.value = pdf;
    const pdfPages = document.getElementsByClassName("pdf-page");
    for (let i = 0; i < pdf._pdfInfo.numPages - 1; i++) {
      pdf.getPage(i + 1).then((page) => {
        const viewport = page.getViewport({ scale: 1 });
        const context = pdfPages[i].getContext("2d");
        pdfPages[i].height = viewport.height;
        pdfPages[i].width = viewport.width;
        page.render({ canvasContext: context, viewport: viewport });
      });
    }
    emit("loaded", pdf);
  });
});
</script>

<template>
  <div v-if="pdfDoc" class="h-full overflow-y-auto">
    <template v-for="index in pdfDoc._pdfInfo.numPages" :key="index">
      <canvas
        class="pdf-page h-full"
        v-show="currentPage <= 0 || index == currentPage"
      ></canvas>
    </template>
  </div>
</template>
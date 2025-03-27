<script setup>
import { onMounted, ref,  } from "vue";
import * as pdfjsDist from "pdfjs-dist";
import * as pdfWorkerMin from "pdfjs-dist/build/pdf.worker.min?url";

const props = defineProps({
  src: {
    type: String,
    default: ""
  },
  currentPage: {
    type: Number,
    default: 0
  }
});

const emit = defineEmits(["loaded"]);
let pdfDoc = ref(null);

onMounted(() => {
  pdfjsDist.GlobalWorkerOptions.workerSrc = pdfWorkerMin.default;
//   pdfjsDist.GlobalWorkerOptions.cMapUrl = "/path/to/cmap/";
//   pdfjsDist.GlobalWorkerOptions.cMapPacked = true;
//   pdfjsDist.GlobalWorkerOptions.fontDir = "/path/to/fonts/";

  pdfjsDist.getDocument(props.src).promise.then((pdf) => {
    pdfDoc.value = pdf;
    const pdfPages = document.getElementsByClassName("pdf-page");
    for (let i = 1; i <= pdfDoc.value._pdfInfo.numPages; i++) {
      pdf.getPage(i).then((page) => {
        const viewport = page.getViewport({ scale: 1 });
        const context = pdfPages[i - 1].getContext("2d");
        pdfPages[i - 1].height = viewport.height;
        pdfPages[i - 1].width = viewport.width;
        page.render({ canvasContext: context, viewport: viewport });
      });
    }
    emit("loaded", pdf);
  });
});
</script>

<template>
  <div v-if="pdfDoc" class="h-full w-full overflow-y-auto overflow-x-hidden">
    <template v-for="index in pdfDoc._pdfInfo.numPages" :key="index">
      <canvas
        class="pdf-page h-full"
        ref="pdfPages"
      ></canvas>
    </template>
  </div>
</template>

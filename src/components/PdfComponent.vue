<script setup>
import { onMounted, ref,  } from "vue";
import * as pdfjsDist from "pdfjs-dist";
import * as pdfWorkerMin from "pdfjs-dist/build/pdf.worker.min?url";
import "pdfjs-dist/web/pdf_viewer.css";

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
  pdfjsDist.AnnotationMode.ENABLE
//   pdfjsDist.GlobalWorkerOptions.cMapUrl = "https://cdn.jsdelivr.net/npm/pdfjs-dist@^3.10.111/cmaps/"
//   pdfjsDist.GlobalWorkerOptions.cMapPacked = true
//   pdfjsDist.GlobalWorkerOptions.fontDir = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.10.111/standard_fonts/LiberationSans-Regular.ttf"

  pdfjsDist.getDocument({ url:props.src,cMapUrl:'https://cdn.jsdelivr.net/npm/pdfjs-dist@^3.10.111/cmaps/',cMapPacked:true}).promise.then((pdf) => {
    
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
  <div v-if="pdfDoc" class=" overflow-y-auto ">
    <template v-for="index in pdfDoc._pdfInfo.numPages" :key="index">
        <div class="w-full h-full px-3 py-2">
       <canvas
        class="pdf-page w-full h-full   "
        ref="pdfPages"
      ></canvas>
        </div>
    </template>
  </div>
</template>

const { createApp, ref } = Vue;

createApp({
  setup() {
    const kmh = ref('');
    const ms  = ref('');

    function fromKmh() {
      ms.value = kmh.value !== '' ? +(kmh.value / 3.6).toFixed(4) : '';
    }

    function fromMs() {
      kmh.value = ms.value !== '' ? +(ms.value * 3.6).toFixed(4) : '';
    }

    return { kmh, ms, fromKmh, fromMs };
  }
}).mount('#app');

Vue.createApp({
    data() {
        return {
            isLoading: false,
            isLoaded: false
        };
    },

    methods:{
        loadData() {
            this.isLoading = true;

            setTimeout(() => {
                this.isLoading = false;
                this.isLoaded = true;
            }, 2000);
        }
    }
}).mount("#app");
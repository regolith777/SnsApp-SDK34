 <!-- template for the modal component -->
<template>
    <div id="headerArea">
            <div id="header">
            
            <div id="type1_center">
                {{title}}
                <span id="type1_left"><a v-on:click="goBack"><img src="img/modoru.png" width="34" height="34" alt="戻る" /></a></span>
                
                <span id="type1_right" v-on:click="onClick"><img src="img/settei_icon.png" width="34" height="34" alt="設定" /></span>
            </div>
            
            </div>
</div>
  
</template>
<style>
#type1_center {
font-weight: bold;
}
</style>

<script>
   // テンプレートの追加
    export default {
      props: [ 'title' ],
      methods: {
          onClick(){
              this.$emit('right-click');
          },
           goBack() {
            window.history.length > 1
            ? this.$router.go(-1)
            : this.$router.push('/')
        }
      }
    }
</script>


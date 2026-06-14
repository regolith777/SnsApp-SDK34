 <!-- template for the modal component -->
<template>
    <div id="headerArea">
            <div id="header">
            
            <div id="type1_center">
                <img :src="getImgUrl(title)" width=auto height=34px>
                <span id="type1_left"><a v-on:click="goBack"><img src="img/modoru.png" width="20" height="20" alt="戻る" /></a></span>
                
                <span id="type1_right"><router-link to="/setting2"><img src="img/settei_icon.png" width="20" height="20" alt="設定" /></router-link></span>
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
    const imgtbl={
        "お問い合わせ":"img\\common\\toiawase_title.png",
        "会話一覧":"img\\common\\chatlist_title.png",
        "お知らせ":"img\\common\\info_title.png",
        "GoogleWallet決済":"img\\common\\payment_title.png",
        "チャット":"img\\common\\chat_title.png",
        " プロフ編集":"img\\common\\prof_title.png",
        "詳細検索":"img\\common\\detail_title.png",
        "写真検索":"img\\common\\photosearch_title.png",
        "Q＆A":"img\\common\\help_title.png",
        "マイページ":"img\\common\\mypage_title.png",
        "利用規約":"img\\common\\kiyaku_title.png",
        "設定":"img\\common\\setting_title.png",
        "リスト検索":"img\\common\\list_title.png",
        "通報":"img\\common\\report_title.png"
    };
   // テンプレートの追加
    export default {
      props: [ 'title' ],
      methods: {
          getImgUrl(title){
            var imgsrc = imgtbl[title]
            return imgsrc;
          },
           goBack() {
            backUrl = this.$router.currentRoute.path;
            window.history.length > 1
            ? this.$router.go(-1)
            : this.$router.push('/')
        }
      }
    }
</script>


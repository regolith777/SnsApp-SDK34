<template>

<div>

<!--　独自headerここから　-->
<myheader title="リスト検索"></myheader>

<!--　独自headerここまで　-->
<div id="contentsArea">
<aside v-for="item in results">
  <a v-bind:href="'#/chara_profile/?q=' + item.MemberId + '&Pref=' + item.Pref +'&Photo=' + item.Photo" ><img width="60" height="60" align="left" v-bind:src='getPhotoUrl(item.Photo)'> <br>
    <p>  {{ item.Name }}  {{ item.Age }}才</p>
    {{item.Pref}}
  </a>
</aside>  
</div>
<myfooter pattern="photosearch"><myfooter>

</div>
</template>
<style>
 p{
  color:black;
}
</style>
<script>

import axios from 'axios'
export default {
 data:function(){
              return{
                error:0,
                page:1,
                loading:true,
                SearchForm:false,
                results:[]
              }
            },
 methods:{
            getPhotoUrl(Url){
                if(BASE_SCHEME == "https://" && Url.indexOf( 'http://' ) >=0){
                return Url.replace( 'http://', 'https://' );
                }else{
                  return Url;
                }
            },
            getScrollBottom:function () {
              var body = window.document.body;
              var html = window.document.documentElement;
              var scrollTop = body.scrollTop || html.scrollTop;
              return html.scrollHeight - html.clientHeight - scrollTop;
            },
            handleScroll (event) {  
              var target = document.getElementById("contentsArea");
              var html = window.document.documentElement;
              var body = window.document.body;
                // スクロールの現在位置 + 親（.item-container）の高さ >= スクロール内のコンテンツの高さ
              //if ((event.target.scrollTop + event.target.offsetHeight) >= event.target.scrollHeight) 
              if((window.scrollY+html.clientHeight) >= body.scrollHeight){
               console.log(window.scrollY);
               this.page++;
               this.getData();
              }
              },
              getData: function () {
                var _this = this;
                _this.loading = true;

                var config = {
                  headers: { 'Access-Control-Allow-Origin': '*' }
                };
                axios.get(API_URL + '/ApMemberList.php' + '?UserId=' + localStorage.getItem(USERID) + '&Page='+this.page+'&D=1', {
                  headers: { 'Access-Control-Allow-Origin': '*' }
                }).then((response) => {
                  _this.error = 0;
                  _this.loading = false;
                  if (response.data) {
                    if(response.data.length > 1){
                    
                    _this.results = _this.results.concat(response.data);
                    }
                  }
                })
                  .catch(error => {
                  this.sending = false
                  
                    throw error
                  });
              }
            },
    mounted: function () {
        // `this` は vm インスタンスを指します
            window.addEventListener('scroll', this.handleScroll);
            this.getData();
    },
    beforeDestroy:function(){
          window.removeEventListener('scroll', this.handleScroll);
          console.log("destroy")
    },
    
}
</script>

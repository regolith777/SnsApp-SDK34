 <!-- template for the modal component -->
<template>
  <div id="footerArea" v-bind:class='{footImg0:isExpanded(),footImg1:!isExpanded()}'>
    <div id="footer" class="row">
    <router-link to="/payment"><img src="img/common/footbutton.png" width="19%" alt="ゴールド購入" /></router-link>
    <router-link to="/friend"><img src="img/common/footbutton.png" width="19%" alt="チャット" /></router-link>
    <router-link v-if="isExpanded()" to="/photosearch"><img src="img/common/footbutton.png" width="19%" alt="写真検索" /></router-link>
    <router-link v-else to="/detailsearch"><img v-on:click="showSearchModal" src="img/common/footbutton.png" width="19%" alt="詳細検索" /></router-link>
    <router-link to="/listsearch"><img src="img/common/footbutton.png" width="19%" alt="リスト検索" /></router-link>
    <router-link to="/"><img src="img/common/footbutton.png" width="19%" alt="マイページ" /></router-link>
    <div id="fcomment" class="comment" v-if="comment > 0">
    <div class="diamond__inner">
       <span>{{comment}}</span>
    </div>
    </div>
    </div>
  </div>
</template>
<style>
.footImg0{
  background-image: url('img/common/footer0.png'); 
}
.footImg1{
  background-image: url('img/common/footer1.png'); 
}
#footerArea{
    background-size:contain;
    background-repeat:no-repeat;
    width: 100%;
}
#fcomment{
  position:absolute;
  top:0px;
  left:34%;
  color:white;
}
#footer .infocount{
  position:absolute;
  top:0px;
  left:96%;
  background-color: red;
  color:white;
}

.comment span{
  position:absolute;
  top:4px;
  left:8px;
  z-index: 1;
}
.diamond__inner {
  width: 0;
  height: 0;
  border-top: 15px solid transparent;
  border-right: 15px solid #ff0000;
  border-bottom: 15px solid transparent;
  border-left: 0 solid transparent;
}

.diamond__inner:after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 15px;
  width: 0;
  height: 0;
  margin: auto 0;
  border-top: 15px solid transparent;
  border-right: 0 solid transparent;
  border-bottom: 15px solid transparent;
  border-left: 15px solid #ff0000;
}

.diamond__inner p {
  position: absolute;
  top: 0;
  left: 0;
  width: 15px;
  height: 15px;
  line-height: 15px;
  text-align: center;
  color: #fff;
  z-index: 1;
}
</style>
<script>
import snsapi from "../../vue/api/snsapi";
import eventHub from '../../vue/eventhub/index'
   // テンプレートの追加
   export default {
    props: [ 'pattern' ],
    data:function() {
      return{
      infocount:InfoCnt,
      comment:CommentCnt
      }
    },
    methods: {
         isExpanded: function() {
            return this.pattern == 'normal';
        },
        showSearchModal:(e)=>{
          eventHub.$emit("openForm","");
        },
        //未読お知らせ数取得
        getAlert:function(){
          var myid = localStorage.getItem(USERID);
          if(myid){
            snsapi.getAlert(myid).then(response=>{

                this.comment = response.CommentNumber;
                this.infocount = response.SupportNumber;
                //InfoCnt = this.infocount;
                //CommentCnt = this.comment;
                this.$store.commit('setInfoCnt', this.infocount);
                this.$store.commit('s', this.comment);
            }).catch(e=>{

            });
          }
        }
    },
    mounted: function() {
    //Ajaxを実行
      this.getAlert();
    
    }

   }
</script>


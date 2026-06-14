   <!-- template for the modal component -->
<template>
   <transition name="modal">
      <div class="modal-mask">
        <div class="modal-wrapper">
          <div class="modal-container">
            <div  v-if="isFirst" class="col-xs-14">
               「ＴＷＯ　ＰＥＡＣＥ」登録には利用規約・プライバシーポリシーの確認、同意を
               いただく必要がございます。
               <br><br>
              <p class="text-center">
              <button class="btn btn-default center-block" @click="close">
                確認しました。
              </button>
              </p>
              <div>   </div>
            </div>
             <div v-if="isSecond">
               
              <form >            
                <div class="form-group">
                   <div class="col-xs-1">
                     <input type="checkbox"  v-model="isCheck">
                   </div>
                   <div class="col-xs-10">
                      利用規約・プライバシーポリシーを確認しました。
                  </div>
                  <div>   </div>
                </div>
              </form>
              
            <div class="col-xs-14"> 
             <p class="text-center">
               <button class="btn btn-default center-block" v-on:click="openUrl('1', $event)">
                利用規約を見る
              </button>
              </p>
               <p class="text-center">
             <button class="btn btn-default center-block" v-on:click="openUrl('2', $event)">
                プライバシーポリシーを見る
              </button>
              </p>
              <p class="text-center">
             <button class="btn btn-default center-block" @click="close2">
                アプリをはじめる
              </button>
              </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>   
</template>
<style>
#commentpre{
    overflow: auto;
    white-space: pre-wrap;
    word-wrap: break-word;

}
.comtitle{
    font-weight: bold;
}
.modal-mask {
    position: fixed;
    z-index: 9998;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, .5);
    display: table;
    transition: opacity .3s ease;
}

.modal-wrapper {
    display: table-cell;
    vertical-align: middle;
}

.modal-container {
    width: 80%;
    height:50%;
    margin: 0px auto;
    padding: 20px 30px;
    background-color: #fff;
    border-radius: 2px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, .33);
    transition: all .3s ease;
    font-family: Helvetica, Arial, sans-serif;
    word-wrap: break-word;
    overflow: scroll;
}

.modal-header h3 {
    margin-top: 0;
    color: #42b983;
}

.modal-body {
    margin: 20px 0;
}

.modal-default-button {
    float: right;
}

/*
 * The following styles are auto-applied to elements with
 * transition="modal" when their visibility is toggled
 * by Vue.
 *
 * You can easily play with the modal transition by editing
 * these styles.
 */

.modal-enter {
    opacity: 0;
}

.modal-leave-active {
    opacity: 0;
}

.modal-enter .modal-container,
.modal-leave-active .modal-container {
    -webkit-transform: scale(1.1);
    transform: scale(1.1);
}


</style>

<script>
import eventHub from "../../vue/eventhub/index";
   export default {
    data: function() {
      return {
        isCheck:false,
      isFirst:true,
       isSecond:false
      }
    },
    methods: {
    close: function(event) {
     this.isFirst=false;
     this.isSecond=true;
    },
     close2: function(event) {
      event.preventDefault();
      if(this.isCheck){
        eventHub.$emit("closeConfirm",this.edit);
        this.$emit("close");
      }else{
          navigator.notification.alert("同意ボタンにチェックして下さい",function () { }, "");
      }
    },
    openUrl:(id,event)=>{
			event.preventDefault();
			var url= BASE_SCHEME + 'twopeace.online/';
			switch(id){
				case '0':
				url +="#tabpage3";
				break;
				case '1':
				url +="agree.html";
				break;
				case '2':
				url +="privacy.html";
				break;
			}
  		window.open(url, '_blank', 'location=yes');
		}
    }      
   }
    
</script>
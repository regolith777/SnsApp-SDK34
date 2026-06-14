<template>
	
<div>

<!--<link rel="stylesheet" href="http://icomi.net/site_css/icomi.css" />-->

<myheader title="設定"></myheader>

<button v-on:click="openUrl('0', $event)">
  運営情報
</button>
</br>
<button v-on:click="openUrl('1', $event)">
  会員規約
</button>
</br>
<button v-on:click="openUrl('2', $event)">
  情報保護方針
</button>
<div id="midasi" style="color:white">
メッセージ通知
</div>
<button  @click="onClick" type="button" class="btn btn-success">{{status}}</button>

<myfooter pattern="normal"><myfooter>
</div>

</template>

<script>
export default {
	data:function(){
	return {
		timer :null,
		status:"true"
	}
  },
	methods: {
		reload:function(){
		var _this = this;
		PushNotification.hasPermission((data) => {
		 _this.status = data.isEnabled ? "ON" :"OFF";
		 var prefs = plugins.appPreferences;
		 var suitePrefs = prefs.suite ("com.adobe.phonegap.push");
		 if(data.isEnabled){
				suitePrefs.store (function(){}, function(){}, 'popupdialog', "true");
		 }else{
			 	suitePrefs.store (function(){}, function(){}, 'popupdialog', "false");
		 }
		});
		},
		onClick:function(){
		//this.status = this.status == "true" ? "false": "true";
		//Intent intent = new Intent();
    	//intent.setAction(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
    	//intent.setData(Uri.parse("package:com.android.settings"));
    	//startActivity(intent);
		  var sApp = startApp.set({ /* params */
                        "action": "Settings:ACTION_APPLICATION_DETAILS_SETTINGS",
                        "uri": "package:online.twopeace.talkrainbow",
                        "intentstart": "startActivity"
                    }, { /* extras */
                        "EXTRA_STREAM": "extraValue1",
                        "extraKey2": "extraValue2"
                    });
                    sApp.start(function () { /* success */
                        console.log("OK");
                    }, function (error) { /* fail */
                        alert(error);
                    });
	  },
		openUrl:(id,event)=>{
			event.preventDefault();
			var url= BASE_SCHEME + 'twopeace.online/';
			switch(id){
				case '0':
				url +="#tabpage2";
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
	},
	beforeDestroy:function(){
    clearInterval(this.timer)
    console.log("destroy")
	},
	mounted: function () {
        // `this` は vm インスタンスを指します
		this.timer = setInterval(this.reload.bind(this),1000);
	}
}</script>
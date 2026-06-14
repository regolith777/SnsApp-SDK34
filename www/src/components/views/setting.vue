<template>
	
<div>


<!--　独自headerここから　-->

<style type="text/css">

#midasi {float:left;
}

#midasibotan {float:right;
}

.clear {
	clear:both;
	}
</style>
<myheader title="設定"></myheader>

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
methods:{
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
                        "uri": "online.twopeace.talkrainbow",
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

}
</script>
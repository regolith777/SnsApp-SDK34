<template>
<div>

<!--　独自headerここから　-->
<myheader title="プロフ編集"></myheader>

<!--　独自headerここまで　-->

<!--　メッセージ欄が改行できないから使わない↓　-->
<style type="text/css">

.txt_Mag2 {
	width:60%;
	height:100px;
}

</style>

<section id="content" style="text-align:center">
  <table border="0" width="100%">
    <tr>
      <td><img src="http://{$_domain_}/site_img/icomi/bbs.png" width="90%"></td>
    </tr>
    <tr>
      <td>
        <form id="frm_UpdateMsg" method="post" action="http://{$_domain_}/p/apl_setting_menu.asp" name="form1" class="validate">
          <font color="#c6659b" size="5px">ジャンル</font><br>
          <font size="5px">{$_selbbsgenre_}</font><br>
          <br>
          <font color="#c6659b" size="5px">メッセージ</font><br>
          <div><font color="red" size="2px">{$_myClosedMsg_}</font></div>
          <font size="5px">
              <!--<input type="text" name="msg" id="txt_Msg" value="{$_myMsg_}" class="required" ByteMax="{$_myMsgMaxLength_}"><br>-->
              <!--<textarea name="msg" id="txt_Msg" value="{$_myMsg_}" class="" ByteMax_Zen="200" cols="25" rows="7" style="font-size:100%;">{$_myMsg_}</textarea><br>-->
              <br>
              <p><input type="button" id="btn_UpdateMsg" value="メッセージ更新"></p>
          </font>
        </form>
      </td>
    </tr>

    <tr>
      <td><br><img src="http://{$_domain_}/site_img/icomi/purofu.png" width="90%"></td>
    </tr>

    <tr>
      <td>
        <form id="frm_UpdateProf" method="post" action="http://{$_domain_}/p/apl_setting_menu.asp" name="form2">
          <font color="#c6659b" size="5px">登録地域</font><br>
          <font size="5px">{$_myarea_}</font><br><br>
<!--　
          <font color="#c6659b" size="5px">登録地区</font><br>
          <font size="5px">{$_mylocal_}</font><br><br>
-->
          <font color="#c6659b" size="5px">{$_labelpr01_}</font><br>
          <font size="5px">{$_selpr01_}</font><br><br>
          <font color="#c6659b" size="5px">{$_labelpr02_}</font><br>
          <font size="5px">{$_selpr02_}</font><br><br>
          <font color="#c6659b" size="5px">{$_labelpr03_}</font><br>
          <font size="5px">{$_selpr03_}</font><br><br>
          <font color="#c6659b" size="5px">{$_labelpr04_}</font><br>
          <font size="5px">{$_selpr04_}</font><br><br>
          <font color="#c6659b" size="5px">{$_labelpr05_}</font><br>
          <font size="5px">{$_selpr05_}</font><br><br>
          <font color="#c6659b" size="5px">{$_labelpr06_}</font><br>
          <font size="5px">{$_selpr06_}</font><br><br>
          <font color="#c6659b" size="5px">{$_labelpr07_}</font><br>
          <font size="5px">{$_selpr07_}</font><br><br>
          <font color="#c6659b" size="5px">{$_labelpr08_}</font><br>
          <font size="5px">{$_selpr08_}</font><br><br>
		  
		  
		  <div style="text-align:center"><p style="text-align:left; width:90%; background-color:#E8E8E8; font-size:16px; margin-left:auto; margin-right:auto">連絡先交換を【OK】に変更後、会員ランク「プレミアム」へランクアップすると連絡先交換が可能になります。プレミアムへのランクアップ方法は「カンタン連絡先交換」をご確認ください。</p></div>
<br>
<a href="http://{$_domain_}/fp/apl_renrakusakikokan.asp?Q={$_Q_}&id={$_myid_}"><img src="http://{$_domain_}/site_img/icomi/renra.png" width="95%" alt="連絡先交換" /></a>
<br>
<br>


		  <!--　
          <font color="#c6659b" size="5px">{$_labelpr09_}</font><br>
          <font size="5px">{$_selpr09_}</font><br><br>
          <font color="#c6659b" size="5px">{$_labelpr10_}</font><br>
          <font size="5px">{$_selpr10_}</font><br>
          <br>-->

<!--　着信設定　非表示

          <img src="http://{$_domain_}/site_img/appli/banner_MAIL_SETTING.gif"><br>
          <font color="#c6659b" size="5px">携帯お知らせ</font><br>
          <font size="5px">{$_seloshirase_}</font><br>
          <br>
          <font color="#c6659b" size="5px">PCお知らせ</font><br>
          <font size="5px">{$_seleoshirase_}</font><br>
          <br>

-->

          <p><font size="5px"><input type="button" name="profileset" value="変更" id="btn_UpdateProf"></font></p>

        </form>
      </td>
    </tr>

<!--　名前変更　-->
<!--
    <tr>
      <td><br><img src="http://{$_domain_}/site_img/icomi/kojinjoho.png" width="90%"></td>
    </tr>

    <tr>
      <td>
        <form method="post" action="http://{$_domain_}/p/apl_setting_menu.asp" name="boxform" id="frm_UpdatePWD" class="validate">
          <font color="#c6659b" size="5px">名前</font><br>
          <font size="5px"><input type="text" name="username" value="{$_myname_}" class="required" ByteMax_Zen="8"></font><br>
          <br>
		  -->
		  
		  <!--　パスワード変更、非表示中
          <font color="#c6659b" size="5px">旧パスワード</font><br>
          <font size="5px"><input type="password" name="oldPW" maxlength="{$_maxpass_}" value="" class="alphanumeric"></font><br>
          <font color="#c6659b" size="5px">新パスワード</font><br>
          <font size="5px"><input type="password" name="newPW" maxlength="{$_maxpass_}" value="" class="alphanumeric"></font><br>
          <br>
		  -->
		  
		  <!--
          <p>
          <font size="5px"><input type="button" name="passset" value="変更" id="btn_UpdatePWD"></font>
          <input type="hidden" name="mode" value="2">
          <input type="hidden" name="Q" value="{$_Q_}">
          <input type="hidden" name="id" value="{$_myid_}">
          {$_hiddendata_}
          </p>
          <br>
        </form>
      </td>
    </tr>
	-->

<!--　メルアド変更　-->
<!--
    <tr>
      <td><br><img src="http://{$_domain_}/site_img/icomi/meruadoresu.png" width="90%"></td>
    </tr>

    <tr>
      <td>
        <form method="post" id="frm_UpdateMail" action="http://{$_domain_}/p/apl_setting_menu.asp" name="boxform" class="validate">
          <font color="#c6659b" size="5px">携帯アドレス</font><br>
          <font size="5px"><input type="text" id=""name="mailaddress" value="{$_myeditmail_}" size="25" placeholder="携帯アドレス(@の前まで)">{$_selmdomain_}</font><br>
          <br>
          <font color="#c6659b" size="5px">PCアドレス</font><br>
          <font size="5px"><input type="text" name="emailaddress" value="{$_myeditemail_}" style="width:80%;" class="email" placeholder="PCアドレス"></font><br>
          <input type="button" name="mailset" id="btn_UpdateMail" value="変更">
          <input type="hidden" name="mode" value="3">
          <input type="hidden" name="Q" value="{$_Q_}">
          <input type="hidden" name="id" value="{$_myid_}">
          {$_hiddendata_}
        </form>
      </td>
    </tr>
	-->
  </table>
</section>
<myfooter pattern="normal"><myfooter>
</div>
<script>
export default {}

</script>
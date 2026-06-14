import Index from './../../components/views/index.vue'
import QA from './../../components/views/qa.vue'
import Chat from './../../components/views/chat.vue'
import PhotoSearch from './../../components/views/photosearch.vue'
import ListSearch from './../../components/views/listsearch.vue'
import CharaProfile from './../../components/views/chara_profile.vue'
import Friend from './../../components/views/friend.vue'
import Setting from './../../components/views/setting.vue'
import Profile from './../../components/views/profile.vue'
import Notice from './../../components/views/notice.vue'
import Payment from './../../components/views/payment.vue'
import DetailSearch from './../../components/views/detailsearch.vue'
import PointList from './../../components/views/pointlist.vue'
import PersonalInfo from './../../components/views/personalinfo.vue'
import MyPage from './../../components/views/mypage.vue'
import Law from './../../components/views/law.vue'
import Setting2 from './../../components/views/setting2.vue'
import Inquire from './../../components/views/inquire.vue'
import Report from './../../components/views/report.vue'

export default [
    { path: '/', component: Index },
    { path: '/qa', component: QA },
    { path: '/chat', component: Chat },
    { path: '/photosearch', component: PhotoSearch },
    { path: '/listsearch', component: ListSearch },
    { path: '/chara_profile', component: CharaProfile },
    { path: '/friend', component: Friend },
    { path: '/setting', component: Setting },
    { path: '/profile', component: Profile },
    { path: '/notice', component: Notice },
    { path: '/payment', component: Payment },
    { path: '/detailsearch', component: DetailSearch },
    { path: '/pointlist', component: PointList },
    { path: '/personalinfo', component: PersonalInfo },
    { path: '/mypage', component: MyPage },
    { path: '/law', component: Law },
    { path: '/setting2', component: Setting2 },
    { path: '/inquire', component: Inquire },
    { path: '/report', component: Report }
]

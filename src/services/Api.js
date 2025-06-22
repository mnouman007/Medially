import rawAxiosInstance from './RawApiHandler';
import axiosInstance from './ApiHandler';
import {Routes} from './Routes';
export const API = {
  registerUser: body => rawAxiosInstance.post(Routes.register, body),
  socialAuth: body => rawAxiosInstance.post(Routes.social, body),
  verifyOTP: body => rawAxiosInstance.post(Routes.verify_otp, body),
  registerPhone: body => rawAxiosInstance.post(Routes.register_phone, body),
  otpGenerate: body => rawAxiosInstance.post(Routes.otp_generate, body),
  updateUserData: body => axiosInstance.patch(Routes.users, body),
  uploadImages: body => axiosInstance.post(Routes.uploadImage, body),
  uploadVideos: body => axiosInstance.post(Routes.videoUpload, body),
  gettingImage: () => rawAxiosInstance.get(Routes.gettingImages),
  updateImage: (id, body) =>
    axiosInstance.patch(`${Routes.updateImages}${id}`, body),
  checkKYC: body => axiosInstance.post(Routes.kyc, body),
  getSettingData: name => axiosInstance.get(`${Routes.settingName}${name}`),
  addImageData: body => axiosInstance.post(Routes.addImage, body),
  reArrangeImage: (id, body) =>
    rawAxiosInstance.patch(`${Routes.reArrange}${id}/rearrange`, body),
  getFirstQuestion: () => rawAxiosInstance.get(`${Routes.gettQuestion}`),
  getQuestions: () => rawAxiosInstance.get(`${Routes.gettingQuestion}`),
  saveQuestionData: body => rawAxiosInstance.post(Routes.saveQuestion, body),
  gettingInterests: () => rawAxiosInstance.get(Routes.getInterests),
  saveInterestsData: body => rawAxiosInstance.post(Routes.addInterests, body),
  addOauthData: body => axiosInstance.post(Routes.addOauth, body),
  gettingMatch: () => rawAxiosInstance.get(Routes.getMatch),
  gettingMatchDetail: id => rawAxiosInstance.get(`${Routes.getMatchDet}${id}`),
  gettingFilter: (minAge, maxAge, distance) =>
    rawAxiosInstance.get(
      `${Routes.getFilter}minAge=${minAge}&&maxAge=${maxAge}&distance=${distance}`,
    ),
  addLikeDislike: body => rawAxiosInstance.post(Routes.postSwipe, body),
  gettingExplore: () => rawAxiosInstance.get(Routes.getSwipe),
  gettingChat: () => rawAxiosInstance.get(Routes.getChat),
  sendingMessage: (chatId, body) =>
    axiosInstance.post(`${Routes.sendMessage}${chatId}/messages`, body),
  gettingMessage: chatId =>
    rawAxiosInstance.get(`${Routes.gettingMessage}${chatId}/messages`),
  deletingMessage: chatId =>
    rawAxiosInstance.delete(`${Routes.delMessage}${chatId}/clear`),
  updateFCM: body => rawAxiosInstance.patch(Routes.token, body),
  ReportUser: body => rawAxiosInstance.post(Routes.report, body),
  blockingUser: body => rawAxiosInstance.post(Routes.blocked, body),
  UnblockUser: blockedUserId =>
    rawAxiosInstance.delete(`${Routes.Unblocked}/${blockedUserId}`),
  gettingNotifications: (page, perPage) =>
    rawAxiosInstance.get(
      `${Routes.getNotifications}page=${page}&&perPage=${perPage}`,
    ),
  gettingQuestionNext: () => rawAxiosInstance.get(Routes.getQuestionNext),
  usersLogOut: body => rawAxiosInstance.post(Routes.logout, body),
  usersReset: body => rawAxiosInstance.post(Routes.reset, body),
  userDelete: body => rawAxiosInstance.delete(Routes.delete, body),
  createChat: body => rawAxiosInstance.post(Routes.startChat, body),
  getFilters: () => rawAxiosInstance.get(Routes.filters),
  ClearFilters: () => rawAxiosInstance.delete(Routes.clearFilter),
  getUserFilters: () => rawAxiosInstance.get(Routes.getUserFilter),
  updateFilters: body => rawAxiosInstance.post(Routes.getUserFilter, body),
  LockImages: id => rawAxiosInstance.patch(`${Routes.lock}${id}/visibility`),
  requestShow: body => rawAxiosInstance.post(Routes.req, body),
  requestApprove: requestId =>
    rawAxiosInstance.post(`${Routes.approve}${requestId}/approve`),
  requestReject: requestId =>
    rawAxiosInstance.post(`${Routes.reject}${requestId}/reject`),
  readMessage: (messageId, body) =>
    rawAxiosInstance.patch(`${Routes.read}${messageId}/read`, body),
  notificationRead: body => rawAxiosInstance.patch(Routes.markRead, body),
  helpCenter: body => axiosInstance.post(Routes.help, body),
  DeleteMessage: (messageId) =>
    rawAxiosInstance.delete(`${Routes.deleteChat}/message/${messageId}`),
  DeleteNotifications: (id) =>
    rawAxiosInstance.delete(`${Routes.noti}/${id}`),
  readSingleNotification: (id) =>
    rawAxiosInstance.patch(`${Routes.singleNotification}${id}`),
  gettingTickets: (page,perPage) => rawAxiosInstance.get(`${Routes.getHelp}page=${page}&perPage=${perPage}`),
  gettingHelpMessage: (id) =>
    rawAxiosInstance.get(`${Routes.help}/${id}`),
  sendingHelpMessage: body => axiosInstance.post(Routes.sendHelpMessage, body),
  changingStatus: (id,body) => rawAxiosInstance.patch(`${Routes.status}/${id}/status`, body),
  deletingChat: (chatId) => rawAxiosInstance.delete(`${Routes.delChat}${chatId}/delete`),


};

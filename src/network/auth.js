import instance from './index.js'

export default {
    Register(data) {
        return instance({
            url: '/v1/create_account',
            method: 'post',
            data: data,
            requestBase: '/api',
        })
    },
    Login(data) {
        return instance({
            url: '/v1/_account_l0gin',
            method: 'post',
            data: data,
            requestBase: '/api',
        })
    },
    ForgetPass(data) {
        return instance({
            url: '/user/forgetpass',
            method: 'post',
            data: data,
            requestBase: '/api',
        })
    },
    ChangePassWord(data) {
        return instance({
            url: '/change-password',
            method: 'post',
            data: data,
            requestBase: '/api',
        })
    }
}
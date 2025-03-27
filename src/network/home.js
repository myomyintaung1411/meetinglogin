import instance from './index.js'

export default {

    getNotice(data) {
        return instance({
            url: '/opt/getNotice',
            method: 'post',
            data: data,
            requestBase: '/api',
        })
    },
    getLinks(data) {
        return instance({
            url: '/v1/get_links',
            method: 'get',
            data: data,
            requestBase: '/api',
        })
    },

}
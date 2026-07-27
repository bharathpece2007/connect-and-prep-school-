import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    vus: 20,         // 20 concurrent virtual users
    duration: '10s', // Run for 10 seconds
};

export default function () {
    const res = http.get('https://connectand-prepschool.vercel.app/');
    check(res, {
        'is status 200': (r) => r.status === 200,
    });
    sleep(1);
}
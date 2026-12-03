import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '1m', target: 5 },
    { duration: '3m', target: 80 },
    { duration: '6m', target: 2 },
  ],
};

export default function () {
  const res = http.get('http://4.172.39.8:3000/login');
  check(res, { 'status is 200': (r) => r.status === 200 });
  sleep(0.1);
}

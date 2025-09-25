const PI = 3.141592;

function getArea(radius) { //원의 면적을 반환해주는 함수
    return PI * radius * radius;
}

function getCircumference(radius) { //원의 둘레를 반환해주는 함수
    return 2 * PI * radius;
}

export default {
    PI, 
    getArea, 
    getCircumference
}; //한꺼번에 모아서 export->default로 내보내기로 변경


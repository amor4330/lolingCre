# lolingCre

React + Spring Boot 모노레포.

## 구조

```
lolingCre/
├── back/    Spring Boot 3.2.5 (Java 21, Gradle)
└── front/   React 19 + Vite + TypeScript
```

## 기술 스택

**Back**
- Spring Boot 3.2.5 / Java 21 / Gradle
- Spring Web, Validation
- MyBatis 3.0.3
- PostgreSQL
- Lombok, DevTools

**Front**
- React 19, TypeScript, Vite 6
- Tailwind CSS 4
- `@google/genai`, lucide-react, motion

## 실행

### 1. 사전 준비

- JDK 21
- Node.js
- PostgreSQL (DB명 `lolingcre`)

### 2. 프론트 빌드

```bash
cd front
npm install
npm run build
```

빌드 결과물이 `front/dist/` 에 생성됩니다.

### 3. 백엔드 실행

```bash
cd back
./gradlew bootRun
```

http://localhost:8080 접속 → React 앱이 표시됩니다.

백엔드는 [WebConfig.java](back/src/main/java/com/lolingcre/backend/config/WebConfig.java) 에서 `../front/dist/` 를 정적 리소스로 매핑합니다.

### 개발 모드 (프론트 핫리로드)

프론트만 따로 dev 서버를 띄울 수도 있습니다.

```bash
cd front
npm run dev    # http://localhost:3000
```

이 경우 백엔드는 API 서버 역할만 합니다.

## 설정

DB 접속 정보: [back/src/main/resources/application.properties](back/src/main/resources/application.properties)

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/lolingcre
spring.datasource.username=postgres
spring.datasource.password=postgres
```

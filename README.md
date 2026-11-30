# Admin Dashboard 專案與經歷管理後台系統

管理專案、經歷與技能庫並提供角色權限控管，以自身經歷作為資料客製化的後台系統。以 Vue 3 + TypeScript + Firebase 實作。

- **三層權限控管**：三種角色權限（admin、editor、user），前端由路由守衛阻擋頁面，Firestore Security Rules 阻擋寫入。
- **統一的錯誤處理**：API 層統一拋出 AppError，store 只在更新錯誤狀態時攔截，頁面再統一顯示錯誤訊息。
- **讀取邊界驗證**：專案與使用者資料自 Firestore 讀回時逐欄驗證，壞資料略過，不拖垮整份列表。
- **內容管理與統計**：專案與經歷在新增、編輯時，使用的技術從技能庫挑選；專案頁可依技術標籤篩選；儀表板統計專案與經歷數量，以圖表呈現專案使用的技術與狀態。

<p align="center">
  <img src="docs/screenshots/01-cover-dashboard.webp" width="800" alt="Dashboard 首頁">
  <br><sub>首頁 Dashboard：專案、技能（總數／公共庫／個人庫）、經歷統計與圖表</sub>
</p>

## [線上 Demo 入口](https://vue-admin-dashboard-4e553.web.app/auth/login)

> Demo 的管理員帳號為公開使用，所有訪客共用同一份資料，資料與角色可能被他人修改。註冊請使用測試信箱，登入後所有人都讀得到使用者資料（含 email）。

| 角色            | 登入方式                                    |
| --------------- | ------------------------------------------- |
| 管理員 admin    | 登入頁點擊「Demo Account」                  |
| 編輯者 editor   | email: editor1@example.com / 密碼: EEE12345 |
| 一般使用者 user | email: user1@example.com / 密碼: UUU123456  |
| 訪客            | 登入頁點擊「訪客模式」                      |

### 30 秒體驗路線

1. 登入頁點擊「Demo Account」，以管理員身分進入首頁（Dashboard）
2. 進入 **Content -> Projects**，試著關鍵字搜尋、用「技術棧篩選」找專案，或新增、編輯一筆
3. 進入 **Content -> Experiences**，點擊兩條時間線內的各個時間段查看內容，並試著新增、編輯、刪除
4. 進入 **Users -> User List**，查看所有使用者與權限（管理員可修改他人權限，不能改自己）
5. 右上角登出，改用「訪客模式」進入，Dashboard、Projects、Experiences 只能瀏覽，不可新增、編輯；使用者列表與設定頁不會顯示。

<table>
  <tr>
    <td align="center" valign="top">
      <img src="docs/screenshots/02-demo-projects-filter.webp" width="480" alt="專案搜尋與技術棧篩選">
      <br><sub>步驟 2：① 關鍵字搜尋　② 技術棧篩選（可複選）<br>③ 已選條件，可個別移除　④ 符合條件的專案（共 4 筆，篩選後 1 筆）</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/03-demo-experiences-timeline.webp" width="480" alt="經歷時間線">
      <br><sub>步驟 3：點擊時間段查看使用技術與核心亮點，可編輯、刪除</sub>
    </td>
  </tr>
</table>

## 角色權限

| 功能                                                     | admin | editor | user | 訪客 |
| -------------------------------------------------------- | ----- | ------ | ---- | ---- |
| 瀏覽 Dashboard、專案、經歷、技能頁面（訪客僅公共技能庫） | ✅    | ✅     | ✅   | ✅   |
| 瀏覽使用者列表、個人資料頁面                             | ✅    | ✅     | ✅   | ❌   |
| 修改自己的暱稱、個人技能庫                               | ✅    | ✅     | ✅   | ❌   |
| 新增/編輯/刪除專案、經歷項目                             | ✅    | ✅     | ❌   | ❌   |
| 公共技能庫（設定頁，僅管理員可見）                       | ✅    | ❌     | ❌   | ❌   |
| 修改他人角色（不能改自己）                               | ✅    | ❌     | ❌   | ❌   |

<table>
  <tr>
    <td align="center" valign="top">
      <img src="docs/screenshots/04-role-admin-vs-guest.webp" width="480" alt="訪客與 admin 選單比較">
      <br><sub>左：訪客只有 Dashboard、Content；右：admin 多了 Users（使用者列表、設定）</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/05-role-edit-permission.webp" width="480" alt="user 與 admin 編輯權限">
      <br><sub>上：user 點擊專案編輯，提示需要編輯者權限；下：admin 開啟編輯抽屜</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="docs/screenshots/06-role-admin-user-list.webp" width="480" alt="使用者列表">
      <br><sub>管理員可修改他人角色，但不能修改自己的角色（游標顯示禁止）</sub>
    </td>
    <td align="center">
      <img src="docs/screenshots/09-guest-redirect.gif" width="480" alt="訪客導向登入頁">
      <br><sub>訪客點擊新增專案，提示需要登入，點擊後導向登入頁</sub>
    </td>
  </tr>
</table>

## 技術棧

| 技術                                                | 用途                                                        |
| --------------------------------------------------- | ----------------------------------------------------------- |
| Vue 3 + TypeScript + Vite                           | 建立頁面與元件、型別檢查、開發與打包                        |
| Pinia                                               | 管理登入與角色、專案、經歷、技能標籤資料與狀態              |
| Vue Router                                          | 路由守衛；meta 供守衛判斷與產生側邊選單和麵包屑；頁面懶載入 |
| Element Plus + Tailwind CSS                         | 建立後台 UI、元件與響應式版面                               |
| Firebase (Auth、Firestore、Security Rules、Hosting) | 登入、資料庫與權限規則、部署                                |

## 設計重點

### 1. 三層權限控管

**問題：** 前端角色判斷可以被繞過（直接輸入網址、修改前端程式碼），該如何有效預防？

**做法：** 由外到內三層，各自負責不同的事。

#### (1). **路由守衛：**

攔截沒有權限的頁面，並確保拿到可信的使用者資料。

- **規則單一來源：** 路由的 `meta`（是否需要登入、所需角色）是單一來源，路由守衛用它來攔截頁面；側邊選單和麵包屑也是用同一份設定來決定顯示，未來新增頁面只需要改設定。
- **等 Firebase 還原登入狀態：** 頁面剛載入時 `auth.currentUser` 還是 `null`，分不出是「尚未還原」或「真的沒登入」，已登入的使用者會被誤導到登入頁，所以守衛等 Firebase 回報後才判斷。
- **使用者資料不做持久化：** 登入狀態由 Firebase Auth 自己保存，store 的使用者資料（角色等）沒有另存；store 沒資料或是 uid 不同時，守衛才重新向 Firestore 取得，換帳號時也不會殘留上一位使用者的資料。
- **補載失敗依錯誤類型處理：** 帳號資料本身有問題（權限被拒、文件不存在、角色欄位非 admin/editor/user）時，重試也不會好，所以登出；斷網等暫時性錯誤不登出，可以重試。登出本身失敗時留在原地，避免無限重導。
- **登入後導回原頁面只接受站內路徑（`getSafeRedirect`）：** 從外部連結或直接輸入網址進來時，目標可能是外部網站或空白頁。

<p align="center">
  <img src="docs/screenshots/07-guard-no-permission.webp" width="700" alt="路由守衛攔截">
  <br><sub>user 直接輸入管理員專屬的設定頁網址，被路由守衛導回 Dashboard 並提示權限不足</sub>
</p>

#### (2). **頁面判斷：**

頁面內按鈕(新增/編輯/刪除)的顯示，由工具函式依角色判斷。

#### (3). **[Firestore Security Rules](firestore.rules)：**

最後的防線，在伺服器端擋住未授權的寫入。

- **欄位白名單：** 使用者只能修改自己的暱稱與個人技能庫，角色欄位一律不可自行修改，避免自行升級權限。
- **管理員不能修改自己的角色：** 防止自行降權後，沒有人可以還原。

<p align="center">
  <img src="docs/screenshots/08-rules-playground-denied.webp" width="700" alt="Rules Playground 拒絕寫入">
  <br><sub>模擬 user 把自己的 role 改為 admin，被 Security Rules 在伺服器端拒絕</sub>
</p>

**例子：註冊授權碼由 Security Rules 驗證：** 最初用 JSON Server 時，授權碼放在前端，註冊時按「一鍵授權」會自動帶入對應授權碼，送出時由前端對比；
後來理解到前端會被繞過，不能信任前端，改用 Firestore 後，改由 Security Rules 驗證，授權碼也存進資料庫，要更換時不必更改程式（註冊頁的「一鍵授權」除外，它仍把授權碼留在前端，見下方限制）。
註冊時，使用者資料與授權碼放進同一 batch 寫入，規則才能用 `getAfter` 讀到授權碼，確保兩筆資料一起成功或一起失敗。

### 2. Pinia 狀態管理

**問題：** 技能頁要同時顯示公共標籤和個人標籤庫，兩邊來源不同，都會被修改。

**做法：** store 存放自 Firestore 獲取的標籤庫（公共庫與個人庫），合併交由 `computed` 並依 `skillOrder` 排序，任何一邊修改，合併結果與畫面一併更新。

- **降級處理：** 個人庫載入失敗時，公共技能照常顯示，只禁止編輯，並清空個人資料，避免殘留上一位使用者資料。
- **API 成功後才修改 store：** 例如刪除分類成功時才修改，避免畫面與資料庫不一致。

### 3. 統一錯誤處理

**問題：** 失敗的來源很多（斷網、權限被拒、Firebase 錯誤等等），如果讓每個頁面各自判斷＋寫訊息，處理方式會不一致，也容易遺漏。

**做法：** 設計時依 API -> store -> 頁面逐層檢查，每一步都問「失敗會怎樣，會不會影響後續資料」，把各種失敗來源統一並傳遞。

#### (1). **API 層（`src/services`）把各種失敗統一成 `AppError`：**

離線檢查、Firestore 權限錯誤(`PermissionDeniedError`)、Firebase Auth 錯誤（`mapAuthError` 轉成中文訊息）。

- **註冊失敗清理：** 註冊時分兩步，先建立 Auth 帳號，再寫入使用者資料到 Firestore。若第二步失敗，會留下有帳號但沒資料的「幽靈帳號」，所以寫入失敗時必須刪除剛建立的帳號。
- **登入成功但找不到使用者資料：** 自動登出，避免「已登入，但 store 沒有資料」。

#### (2). **store 層：** 只在需要更新錯誤狀態時攔截錯誤。

#### (3). **頁面層：** 統一攔截錯誤後用 `showErrorMessage` 顯示訊息。

### 4. TypeScript 型別與讀取邊界

**問題：** Firestore 的 `DocumentData` 欄位都是 `any`，編譯器不會檢查，壞資料可能會流進 store。

**做法：**

- 專案與使用者資料在讀取邊界中逐欄驗證，缺欄位或格式錯誤就拋出 `AppError`；列表讀取時略過單筆壞資料，不讓整份列表失效。
- `Timestamp`（如 `buildDate`）在讀取邊界時一次轉成 `Date`，頁面只需讀取。
- 新增與編輯用的型別，由讀取型別衍生，避免重複定義。

## 範圍和已知限制

### 功能範圍

| 頁面       | 目前不包含                                                                     |
| ---------- | ------------------------------------------------------------------------------ |
| 登入       | 忘記密碼、Google 登入                                                          |
| Dashboard  | 點擊數據跳轉到已篩選的頁面；圖表為自繪的比例條，無互動                         |
| 專案       | 專案詳情頁面；圖片需以網址設定，尚無上傳功能                                   |
| 經歷       | 時間線固定兩條（學習、工作），不能新增或刪除整條；各時間段可以新增、編輯、刪除 |
| 技能       | 標籤拖移（調整順序、跨分類移動）                                               |
| 設定       | 目前僅有公共技能庫管理（限管理員，其他角色看不到此頁）；主題切換等設定尚未實作 |
| 個人資料   | 只能修改暱稱                                                                   |
| 使用者列表 | 刪除使用者帳號（需至 Firebase 後台操作）                                       |

### 技術與 Demo 限制

- Demo 為了方便體驗，註冊頁的「一鍵授權」按鈕與登入頁的「Demo Account」，把授權碼和管理員帳密寫在前端程式碼中，任何人都能取得 admin、editor 權限；正式環境不應公開授權碼與帳密。
- 所有訪客共用同一份資料，修改會影響後面的人。
- 使用者資料（含 email）所有登入者皆可讀取，Demo 註冊請使用測試信箱。
- 技能與經歷資料自 Firestore 讀回後，仍以型別斷言轉型（編譯器直接相信資料格式，不會實際檢查），尚未逐欄驗證。
- 列表遇到格式錯誤的壞資料時會略過，目前只在 console 警告，尚無後續處理或修復機制。
- 個人與公共標籤同名時會同時顯示，尚無去重。
- 尚無自動化測試，也沒有全域的登入失效偵測。
- 目前只有專案編輯有未儲存變更檢查（dirty check）；技能庫、經歷、個人資料頁面儲存鈕不會因尚未修改而禁用，離開頁面也沒有警告。
- 刪除公共分類後，該分類下的個人標籤不再顯示，資料仍保留，但目前無後續處理。
- 個人技能庫尚無新增分類功能，排序目前跟著公共技能，尚無自己的分類排序。

## 後續規劃

- **近期（品質）：** 補齊技能與經歷的讀取驗證、補上單元測試、技能標籤去重、全域登入失效偵測
- **之後（功能）**：未儲存變更偵測、專案詳情頁、專案圖片上傳、Dashboard 圖表套件與點擊跳轉、經歷時間線動態增刪並與專案技能連動、標籤拖移與個人庫新增分類、更多設定項目
- **長期（擴充）**：忘記密碼與 Google 登入、壞資料處理、頁面快取與主程式拆分、Demo 定期重設（共用資料還原初始狀態）

## 本機執行（選用）

建議直接使用上方的 Demo。
後端為 Firebase，本機執行需要自己的 Firebase 專案（啟用 Authentication 與 Firestore、部署 `firestore.rules`，並手動建立初始資料），因此本專案不附完整自行部署教學。

環境：Node 20.19+（或 22.12+）、pnpm

```bash
pnpm install
cp .env.example .env.local   # 填入你自己的 Firebase 設定
pnpm dev                     # 開發模式
pnpm type-check              # 型別檢查
pnpm lint                    # 檢查並自動修正
pnpm build                   # 型別檢查後打包
```

## 專案結構

```
firestore.rules      # Firestore Security Rules
docs/screenshots/    # README 截圖
src/
├─ assets/           # 靜態資源（圖片、動畫）
├─ components/       # 共用元件
├─ composables/      # 可重用邏輯，例如 Dashboard 統計
├─ constants/        # 常數：角色、專案狀態、Dashboard 設定
├─ firebase/         # Firebase 初始化（讀取 .env.local）
├─ layouts/          # 版面：側邊選單、麵包屑
├─ router/           # 路由與守衛（meta 為權限單一來源）
├─ services/         # API 層：所有 Firestore / Auth 操作，統一拋出 AppError
├─ stores/           # Pinia：使用者、專案、經歷、技能
├─ styles/           # 全域樣式（Sass）
├─ types/            # TypeScript 型別
├─ utils/            # 工具：錯誤處理、角色判斷、日期、網路狀態
└─ views/            # 頁面：登入、Dashboard、專案、經歷、技能、使用者等
```

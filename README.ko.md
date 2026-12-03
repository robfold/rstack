# rstack

Claude Code에서 Claude Opus로 일할 때 쓰는 Rob의 스킬 묶음입니다.

에이전트는 안 끝난 일을 끝났다고 하고, 엉뚱한 곳을 고치고, 사람을 붙잡는 서술형 질문을 던집니다. rstack은 그걸 막는 스킬 모음입니다. 모든 주장에는 증거를 붙이고, 고치기 전에 실패하는 검사부터 만들고, 결정은 한 번에 하나씩 묻고, 서브에이전트는 정확도를 살 때만 씁니다.

모델은 한 계열만 씁니다. Opus가 이끌고 서브에이전트는 일에 맞춰 Opus·Sonnet·Haiku를 씁니다.

## 설치

```bash
/plugin marketplace add robfold/rstack
/plugin install robfold-stack@robfold
```

기존에 `rstack@robfold` 또는 `rstack-writing-ko@robfold`를 설치했다면 마켓플레이스를 업데이트하고 새 이름으로 한 번 설치하세요. 저장해 둔 호출 명령의 플러그인 이름도 바꿔 주세요.

Claude Code에서 다음과 같이 요청할 수 있습니다.

```text
/robfold-stack:rob-mode CSV를 내보내면 마지막 줄이 빠진다. 실패하는 테스트를 만들고 버그를 고친 뒤 테스트 결과를 보여 줘.
```

한국어 글쓰기 스킬 10개는 `robfold-writing-ko`, 범위 이탈을 잡는 훅은 `scope-harisen`입니다. 같은 marketplace에서 설치합니다.

```bash
/plugin install robfold-writing-ko@robfold
/plugin install scope-harisen@robfold
```
 묶인 스킬 목록과 갱신 방법은 영어 README에 있습니다.

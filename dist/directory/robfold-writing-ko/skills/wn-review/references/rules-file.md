# 작품 규칙 파일

작품의 바이블에서 수치로 비교할 규칙을 골라 기록한다. 시점이나 장르 계약처럼 문맥을 읽어야 하는 판단은 심사표에 둔다.

규칙 파일은 작품 폴더가 아니라 이 도구 저장소의 `cases/<작품>/rules.json`에 둔다. 과제가 다른 곳을 정하면 그곳에 둔다. 항목마다 `source`에 바이블 칸 이름을 적는다. 바이블이 바뀌면 같이 고칠 수 있게 하기 위해서다.

## 모양

```json
{
  "work": "<작품 이름>",
  "length": { "count": "with-spaces", "min": 4000, "target": 5000, "source": "바이블 「판매처·분량·주기」" },
  "forbidden": [
    { "id": "<짧은 id>", "pattern": "<정규식>", "label": "<무엇을 막나>", "source": "바이블 「문체 기준」", "severity": "block", "scope": "narration" }
  ],
  "limits": [
    { "id": "<짧은 id>", "pattern": "<정규식. 문장 단위로 센다>", "max": 2, "label": "<무엇을 세나>", "source": "바이블 「문체 기준」", "severity": "advice", "scope": "all" }
  ],
  "openingWall": { "maxChars": 800, "source": "바이블 「장르 계약」" },
  "sameEndRun": 3
}
```

| 칸 | 뜻 | 빼면 |
|---|---|---|
| `work` | 작품 이름 | 없어도 된다 |
| `length.count` | 세는 법 `with-spaces`, `no-spaces`, `novelpia`(`../../wn-write/references/length.md`) | `with-spaces` |
| `length.min`, `length.target` | 하한과 목표 | `length.md` 기본값 |
| `forbidden` | 나오면 안 되는 표현. 본문 문단마다 찾는다 | 금지어를 보지 않는다 |
| `limits` | 회차 하나에 `max`번까지 허용하는 표현. 문장 단위로 센다. 한 문장에 두 번 나와도 한 번이다 | 한도를 보지 않는다 |
| `severity` | `block`(막힘) 또는 `advice`(제안) | `block` |
| `scope` | 어느 문단에서 찾나. `all`(모든 문단), `narration`(지문만: 대사·속말·상태창 줄을 뺀다), `dialogue`(대사·속말 줄만) | `all` |
| `openingWall.maxChars` | 1화 첫 대사·상태창 전 서술의 상한(공백 포함) | 800. 근거 없는 시작값이다 |
| `sameEndRun` | 같은 끝 모양이 몇 회차 이어지면 알릴지 | 3 |

## 지킬 것

- 작가가 이번에 다른 세는 법을 정했으면 해당 방식으로 정한 하한과 목표가 있는지 확인한다.
- 상태창·시스템 문구에만 허용하는 말(예: 「레벨업」)은 `scope: "narration"`으로 지문에서만 막는다.
- 악역의 대사처럼 이야기에 필요한 거친 말은 `scope: "narration"`으로 지문에서만 막는다. 독자를 비하하는 말처럼 어디서도 안 되는 말만 `all`로 둔다.
- 예시 회차에서 금지어나 한도로 짚은 문장을 한 줄씩 읽어 의도적으로 허용한 대사가 섞이지 않았는지 본다.
- 고구마 연속 회차의 상한, 첫 사이다를 둘 회차처럼 공개 근거가 없는 값은 이 파일에 넣지 않는다. 바이블에 작가가 정한 값이 있으면 심사자가 원장을 보고 판단한다.

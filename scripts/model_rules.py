#!/usr/bin/env python3
"""青萍产品型号规则：编码映射统一维护在代码中，不写入数据库。

型号格式：QP-<代号>-<版本>-<功能><通信><定制>[<颜色>]，颜色可省略。
例如 QP-DANY-1-AWAB：Dany 第 1 版、Wi-Fi、标准版、黑色；省略颜色为 QP-DANY-1-AWA。
"""

import re

# 合法产品代号（按型号规则文档登记）
PRODUCT_CODES = {
    "SNOW": "Snow",
    "DANY": "Dany",
    "ROBB": "Robb",
    "DUCK": "Duck",
    "GOOSE": "Goose",
    "PHE": "Pheasant",
    "TEAL": "Teal",
    "DOVE": "Dove",
    "FROG": "Frog",
    "HODOR": "Hodor",
    "CASTLE": "Castle",
}

FUNCTION_CODES = {
    "A": "默认",
    "B": "气压",
    "C": "CO₂",
    "P": "PM",
    "F": "甲醛",
    "L": "光照",
    "M": "人存",
}

COMM_CODES = {
    "W": "Wi-Fi",
    "T": "Thread",
    "C": "Cellular",
    "S": "Sub-G",
    "R": "LoRa",
    "B": "Bluetooth",
    "X": "多种通信",
}

COLOR_CODES = {
    "W": "白色",
    "S": "银色",
    "B": "黑色",
    "U": "蓝色",
    "E": "米色",
    "G": "绿色",
    "Y": "灰色",
}

# 已分配的定制代码；新增定制版须先在此登记
CUSTOM_CODES = {
    "A": "标准版",
    "M": "米家版",
    "H": "供热版",
}

MODEL_RE = re.compile(
    r"^QP-(?P<code>[A-Z][A-Z0-9]*)-(?P<version>[1-9])-"
    rf"(?P<function>[{''.join(FUNCTION_CODES)}])"
    r"(?P<comm>[WTCRSBX])(?P<custom>[A-Z])(?P<color>[WSBUEGY])?$"
)

# 历史型号：保留原编号，不按新规则校验；代号与版本用于目录归类
LEGACY_MODEL_PARTS = {
    "CGG3T": ("GOOSE", 3),
    "CGS2": ("SNOW", 2),
    "CGDN1": ("DANY", 1),
    "CGG3": ("DUCK", 3),
    "CGD1": ("DOVE", 1),
    "CGDK3": ("DUCK", 3),
    "CGF2W": ("FROG", 1),
    "CGF2C": ("FROG", 1),
    "CGC1": ("CHICKEN", 1),
    "CGP23W": ("PHE", 1),
    "CGP23N": ("PHE", 1),
    "CGP23L": ("PHE", 1),
    "CGP23LH": ("PHE", 1),
    "CGP22W": ("PHE", 1),
    "CGP22N": ("PHE", 1),
    "CGP22N-LY": ("PHE", 1),
    "CGP22CT1": ("PHE", 1),
    "CGP22L": ("PHE", 1),
    "CGP22LH": ("PHE", 1),
    "CGGK1N": ("GECKO", 1),
    "CGGK1SLN": ("GECKO", 1),
    "CGGK1C": ("GECKO", 1),
    "CGGK1SLC": ("GECKO", 1),
    "CGH1": ("HODOR", 1),
    "CGPR1T": ("PARROT", 1),
    "CGPR1": ("PARROT", 1),
    "CGM1": ("MAGPIE", 1),
    "CGSW1SC": ("SWIFT", 1),
    "CGSW1DC": ("SWIFT", 1),
    "CGSW1D": ("SWIFT", 1),
    "CGSPR1-1": ("SPARROW", 1),
    "CGR1W": ("ROBB", 1),
    "CGR1C": ("ROBB", 1),
    "CGR1L": ("ROBB", 1),
    "CGR1LH": ("ROBB", 1),
    "CGR1PW": ("ROBB", 1),
    "CGR1PC": ("ROBB", 1),
    "CGR1PL": ("ROBB", 1),
    "CGR1PLH": ("ROBB", 1),
    "CGR1A86": ("ROBB", 1),
    "CGR1AD86": ("ROBB", 1),
    "CGR1B": ("ROBB", 1),
    "CGR1AD": ("ROBB", 1),
    "CGP22C": ("PHE", 1, "C"),
    "CGP22CN": ("PHE", 1, "C"),
    "CGP22CC": ("PHE", 1, "C"),
    "CGP22CL": ("PHE", 1, "C"),
    "CGP22CLH": ("PHE", 1, "C"),
}

# 历史代号的中文/英文展示名
LEGACY_CODE_NAMES = {
    "CHICKEN": "Chicken",
    "GECKO": "Gecko",
    "HODOR": "Hodor",
    "PARROT": "Parrot",
    "MAGPIE": "Magpie",
    "SWIFT": "Swift",
    "SPARROW": "Sparrow",
    "ROBB": "Robb",
}


# 已发布的 QP 型号沿用原编号，解析时补入默认功能位。
PRE_FUNCTION_MODELS = {
    "QP-DANY-2-WAW", "QP-DANY-2-WMW", "QP-DOVE-2-BAE", "QP-FROG-1-WAW",
    "QP-HODOR-2-TAW", "QP-SNOW-3-WAB", "QP-SNOW-3-WAW",
}


def parse_model(model):
    """解析新规则型号；不符合规则时返回 None。"""
    if model in PRE_FUNCTION_MODELS:
        prefix, suffix = model.rsplit("-", 1)
        model = f"{prefix}-A{suffix}"
    match = MODEL_RE.fullmatch(model)
    if not match:
        return None
    parts = match.groupdict()
    if parts["code"] not in PRODUCT_CODES:
        return None
    if parts["custom"] not in CUSTOM_CODES:
        return None
    return {
        "code": parts["code"],
        "version": int(parts["version"]),
        "function": parts["function"],
        "comm": parts["comm"],
        "color": parts["color"] or "",
        "custom": parts["custom"],
    }


def model_parts(model):
    """返回目录分组所需的代号与版本；历史型号按登记表回退。"""
    parts = parse_model(model)
    if parts:
        return parts
    legacy = LEGACY_MODEL_PARTS.get(model)
    if legacy:
        parts = {"code": legacy[0], "version": legacy[1]}
        if len(legacy) == 3:
            parts["function"] = legacy[2]
        return parts
    return None


def code_name(code, function="A"):
    if code == "PHE" and function in ("B", "C"):
        return "Pheasant Baro" if function == "B" else "Pheasant CO2"
    return PRODUCT_CODES.get(code) or LEGACY_CODE_NAMES.get(code)


def is_legacy(model):
    return model in LEGACY_MODEL_PARTS


def build_model(code, version, comm, color, custom, function="A"):
    """按规则拼装型号并校验各字段。返回 (model, error)。"""
    code = (code or "").strip().upper()
    comm = (comm or "").strip().upper()
    color = (color or "").strip().upper()
    custom = (custom or "").strip().upper()
    if code not in PRODUCT_CODES:
        return None, f"代号 {code} 不在合法代号表内"
    if not re.fullmatch(r"[1-9]", str(version).strip()):
        return None, "版本须为 1–9 的一位数字"
    function = (function or "").strip().upper()
    if function not in FUNCTION_CODES:
        return None, f"功能代码须为 {' / '.join(FUNCTION_CODES)}"
    if comm not in COMM_CODES:
        return None, f"通信代码须为 {' / '.join(COMM_CODES)}"
    if color and color not in COLOR_CODES:
        return None, f"颜色代码须为 {' / '.join(COLOR_CODES)}，或省略"
    if custom not in CUSTOM_CODES:
        return None, f"定制代码须为 {' / '.join(CUSTOM_CODES)}（新增定制须先登记）"
    return f"QP-{code}-{int(version)}-{function}{comm}{custom}{color}", None

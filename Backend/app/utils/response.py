def success(data=None, message="Success"):
    return {
        "success": True,
        "message": message,
        "data": data
    }


def error(message="Error", details=None):
    return {
        "success": False,
        "message": message,
        "details": details
    }
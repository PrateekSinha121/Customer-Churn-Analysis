from app.utils.response import error
from app.utils.logger import logger


def register_error_handlers(app):

    @app.errorhandler(ValueError)
    def handle_value_error(e):
        logger.warning(str(e))
        return error("Validation error", str(e)), 400

    @app.errorhandler(FileNotFoundError)
    def handle_file_error(e):
        logger.error(str(e))
        return error("File not found", str(e)), 404

    @app.errorhandler(Exception)
    def handle_exception(e):
        logger.error("Unexpected error", exc_info=True)
        return error("Internal server error"), 500
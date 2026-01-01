from rest_framework.pagination import PageNumberPagination

class StudentPagination(PageNumberPagination):
    page_size = 5                 # students per page
    page_size_query_param = 'size'
    max_page_size = 20

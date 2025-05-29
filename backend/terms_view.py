from rest_framework.views import APIView
from rest_framework.response import Response

class TermsView(APIView):
    def get(self, request):
        return Response({
            "terms": "Prin folosirea acestei aplicații sunteți de acord cu procesarea datelor personale pentru monitorizarea breșelor de securitate."
        })
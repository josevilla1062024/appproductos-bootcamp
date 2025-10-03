using appProductosProCodeSrv as service from '../../srv/service';
using from '../annotations';

annotate service.Proveedores with @(
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Value : nombre,
            Label : 'Nombre',
        },
        {
            $Type : 'UI.DataField',
            Value : contacto,
        },
        {
            $Type : 'UI.DataField',
            Value : telefono,
        },
    ],
    UI.FieldGroup #Main : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Value : nombre,
                Label : 'Nombre',
            },
            {
                $Type : 'UI.DataField',
                Value : contacto,
            },
            {
                $Type : 'UI.DataField',
                Value : telefono,
            },
        ],
    },
);

